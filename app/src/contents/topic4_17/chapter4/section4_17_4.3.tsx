import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MartingaleMethods() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">公平な賭けとは、次の時点の所持金の期待値が、現在の所持金に等しい賭けです。この性質をもつ確率変数の列をマルチンゲールといいます。どんな戦略でやめる時期を決めても、公平な賭けの期待値は変えられない、という直感を定理にします。</p>

            <p className="leading-relaxed">この定理を使うと、前の節の公式が、差分方程式を解かずに得られます。マルチンゲールは、連鎖の関数をうまく選んで、保存される期待値を作る道具です。より一般の理論は確率過程論の中心ですが、ここではマルコフ連鎖で必要な範囲に絞ります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マルチンゲールと停止定理</h2>

            <p className="leading-relaxed">情報の増大列 <InlineMath math="\mathcal{F}_n" /> を考えます。</p>

            <ContentBox type="definition" title="Definition 4.3-1 (マルチンゲール)">
                <p>可積分な確率変数列 <InlineMath math="(M_n)" /> が、各 <InlineMath math="n" /> で <InlineMath math="\mathcal{F}_n" /> 可測で</p>
                <BlockMath math="\mathbb{E}[M_{n+1} \mid \mathcal{F}_n] = M_n" />
                <p className="mt-2">を満たすとき、<InlineMath math="(\mathcal{F}_n)" /> に関する<b>マルチンゲール</b>（martingale）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (公平な賭け)">
                <p><InlineMath math="S_n = i + \xi_1 + \cdots + \xi_n" />（<InlineMath math="\xi_k = \pm 1" /> が等確率）は、<InlineMath math="\mathbb{E}[\xi_{n+1} \mid \mathcal{F}_n] = 0" /> だからマルチンゲールである。</p>
            </ContentBox>

            <p className="leading-relaxed">マルコフ連鎖からは、系統的にマルチンゲールが作れます。<InlineMath math="\displaystyle (Pf)(x) = \sum_y p(x,y) f(y)" /> と書きます。</p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (連鎖から作るマルチンゲール)">
                <p><InlineMath math="f(X_n)" /> と <InlineMath math="(Pf)(X_n)" /> がすべての <InlineMath math="n" /> で可積分ならば、次の列はマルチンゲールである。</p>
                <BlockMath math="M_n = f(X_n) - \sum_{k=0}^{n-1} (Pf - f)(X_k)" />
                <p className="mt-2">特に <InlineMath math="Pf = f" /> ならば <InlineMath math="f(X_n)" /> がマルチンゲールである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>マルコフ性より <InlineMath math="\mathbb{E}[f(X_{n+1}) \mid \mathcal{F}_n] = (Pf)(X_n)" /> である。<InlineMath math="M_{n+1} - M_n" /> は <InlineMath math="f(X_{n+1}) - (Pf)(X_n)" /> に等しいので、条件付き期待値は <InlineMath math="0" /> になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">歩みの例で、3つのマルチンゲールを作ります。</p>

            <ContentBox type="example" title="Example 4.3-2 (歩みの3つのマルチンゲール)">
                <p>対称な歩みでは <InlineMath math="S_n" /> と <InlineMath math="S_n^2 - n" /> がマルチンゲールである。偏った歩みでは <InlineMath math="(q/p)^{S_n}" /> がマルチンゲールである。<InlineMath math="p (q/p) + q (p/q) = 1" /> だからである。</p>
            </ContentBox>

            <p className="leading-relaxed">次が中心となる定理です。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (停止定理)">
                <p><InlineMath math="(M_n)" /> をマルチンゲール、<InlineMath math="T" /> を停止時刻とする。次のいずれかが成り立てば <InlineMath math="\mathbb{E}[M_T] = \mathbb{E}[M_0]" /> である。</p>
                <p className="mt-2">(1) <InlineMath math="T" /> は有界である。</p>
                <p className="mt-2">(2) <InlineMath math="T < \infty" /> a.s. で、<InlineMath math="|M_{n \wedge T}| \leq C" /> となる定数 <InlineMath math="C" /> がある。</p>
                <p className="mt-2">(3) <InlineMath math="\mathbb{E}[T] < \infty" /> で、<InlineMath math="n < T" /> では <InlineMath math="|M_{n+1} - M_n| \leq C" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>次の分解が成り立つ。</p>
                <BlockMath math="M_{n \wedge T} = M_0 + \sum_{k=0}^{n-1} (M_{k+1} - M_k) 1_{\lbrace T > k \rbrace}" />
                <p className="mt-2"><InlineMath math="\lbrace T > k \rbrace \in \mathcal{F}_k" /> だから、各項の期待値は <InlineMath math="0" /> で、<InlineMath math="\mathbb{E}[M_{n \wedge T}] = \mathbb{E}[M_0]" /> である。(1) は <InlineMath math="n" /> を大きくとればよい。(2) は <InlineMath math="M_{n \wedge T} \to M_T" /> に有界収束定理を使う。(3) は <InlineMath math="|M_0| + CT" /> が可積分な上界になるので、優収束定理を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理を使うと、破産問題の答えが一行で得られます。</p>

            <ContentBox type="example" title="Example 4.3-3 (破産確率の別証明)">
                <p>公平な賭けで <InlineMath math="T" /> を吸収の時刻とする。<InlineMath math="0 \leq S_{n \wedge T} \leq N" /> だから (2) より <InlineMath math="\mathbb{E}[S_T] = i" /> である。<InlineMath math="\mathbb{E}[S_T] = N h(i)" /> だから <InlineMath math="h(i) = i/N" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">条件を外すと、結論は成り立ちません。対称な歩みを原点から出発させ、<InlineMath math="1" /> に着くまでの時刻を <InlineMath math="T" /> とすると、<InlineMath math="S_T = 1" /> ですが <InlineMath math="S_0 = 0" /> です。この <InlineMath math="T" /> の期待値は無限大です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ウォルドの等式</h2>

            <p className="leading-relaxed">和の項の数がランダムな場合の期待値を与えるのが、ウォルドの等式です。</p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (ウォルドの等式)">
                <p><InlineMath math="\xi_1, \xi_2, \ldots" /> を可積分な独立同分布列とし、<InlineMath math="S_n = \xi_1 + \cdots + \xi_n" /> とする。<InlineMath math="T" /> が <InlineMath math="\sigma(\xi_1, \ldots, \xi_n)" /> に関する停止時刻で <InlineMath math="\mathbb{E}[T] < \infty" /> ならば、次が成り立つ。</p>
                <BlockMath math="\mathbb{E}[S_T] = \mathbb{E}[T] \, \mathbb{E}[\xi_1]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle S_T = \sum_{k \geq 1} \xi_k 1_{\lbrace T \geq k \rbrace}" /> と書く。<InlineMath math="\lbrace T \geq k \rbrace" /> は <InlineMath math="\xi_1, \ldots, \xi_{k-1}" /> で定まるので、<InlineMath math="\xi_k" /> と独立である。絶対値をとった和の期待値は <InlineMath math="\mathbb{E}|\xi_1| \, \mathbb{E}[T] < \infty" /> だから、和と期待値を交換できる。各項の期待値は <InlineMath math="\mathbb{E}[\xi_1] \mathbb{P}(T \geq k)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">さいころを使った簡単な場合で確かめます。</p>

            <ContentBox type="example" title="Example 4.3-4 (さいころを6が出るまで振る)">
                <p>6が出るまで振ると、回数の期待値は <InlineMath math="6" /> である。1回の目の期待値は <InlineMath math="3.5" /> だから、合計の期待値は <InlineMath math="21" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">停止定理とウォルドの等式は、待ち行列の解析でも重要な役割を果たします。次の節では、家系の絶滅の問題に進みます。</p>

            <ContentBox type="remark" title="倍賭けの戦略">
                <p>負けるたびに賭け金を2倍にすれば、勝った時点で必ず1単位の利益が出ます。しかし、この戦略は停止定理の条件を満たしません。必要な資金に上限がないからです。資金が有限なら、大きな損失の確率が残り、期待値は変わりません。</p>
            </ContentBox>

            <p className="leading-relaxed">停止定理の3つの条件は、どれも大きな値が稀に現れる状況を抑えるためのものです。条件を確認せずに等式を使うと、誤った結論が出ます。応用の場面では、停止時刻が有限であること、途中の値が暴れないことを、必ず確かめてください。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>マルチンゲールは、次の値の条件付き期待値が現在の値に等しい列である。</li>
                    <li>適切な条件のもとで、<InlineMath math="\mathbb{E}[M_T] = \mathbb{E}[M_0]" /> である（停止定理）。</li>
                    <li>ウォルドの等式により、ランダムな個数の和の期待値は積になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
