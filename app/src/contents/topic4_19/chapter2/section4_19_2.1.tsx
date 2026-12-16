import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4194 } from '../figures/Figures';

export default function MartingaleDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">毎回の勝ち負けが公平な賭けでは、これまでの結果がどうであっても、今後の所持金の平均は現在の所持金に等しくなります。この「条件付き期待値が現在の値に一致する」という性質だけを取り出したものがマルチンゲールです。</p>

            <p className="leading-relaxed">簡単な性質に見えますが、ここから、最大値の評価、停止の定理、収束の定理という強力な道具がすべて導かれます。独立性のような強い仮定がいらないので、確率積分や統計、数理ファイナンスの基礎にもなります。この節では定義と代表的な例、そして新しいマルチンゲールをつくる方法を整理します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義と例</h2>

            <p className="leading-relaxed">時間の添字は、離散時間なら <InlineMath math="n = 0, 1, 2, \ldots" />、連続時間なら <InlineMath math="t \geq 0" /> とします。フィルトレーションを1つ固定して考えます。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (マルチンゲール)">
                <p>適合した可積分な過程 <InlineMath math="(M_t)" /> が、すべての <InlineMath math="s < t" /> で</p>
                <BlockMath math="E[M_t \mid \mathcal{F}_s] = M_s" />
                <p className="mt-2">を満たすとき、<b>マルチンゲール</b>（martingale）という。等号を <InlineMath math="\geq" /> にしたものを<b>劣マルチンゲール</b>（submartingale）、<InlineMath math="\leq" /> にしたものを<b>優マルチンゲール</b>（supermartingale）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (ランダムウォークの2つのマルチンゲール)">
                <p>独立な <InlineMath math="\xi_k = \pm 1" />（確率 <InlineMath math="1/2" /> ずつ）の和 <InlineMath math="S_n" /> はマルチンゲールである。<InlineMath math="E[S_{n+1} \mid \mathcal{F}_n] = S_n + E\xi_{n+1} = S_n" /> だからである。また <InlineMath math="S_{n+1}^2 = S_n^2 + 2 S_n \xi_{n+1} + 1" /> より、<InlineMath math="E[S_{n+1}^2 \mid \mathcal{F}_n] = S_n^2 + 1" /> である。したがって <InlineMath math="S_n^2 - n" /> もマルチンゲールで、<InlineMath math="S_n^2" /> は劣マルチンゲールである。</p>
            </ContentBox>

            <Figure label="Figure 2.1-1" caption={<>ランダムウォークの道。位置の平均は出発点のままで、散らばりだけが時間とともに広がる。</>}>
                <Fig4194 />
            </Figure>

            <p className="leading-relaxed">定義の等式は、隣り合う時刻で成り立てば、タワー性を繰り返し使うことで任意の2時刻でも成り立ちます。離散時間で確かめるときは、1歩先だけを計算すれば十分です。</p>

            <p className="leading-relaxed">もう1つの基本的な例は、1つの確率変数の予測値を時間順に並べたものです。可積分な <InlineMath math="Z" /> に対して <InlineMath math="M_n = E[Z \mid \mathcal{F}_n]" /> とおくと、タワー性によりマルチンゲールになります。情報が増えるにつれて予測が更新されていく様子を表しています。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">凸関数と変換</h2>

            <p className="leading-relaxed">マルチンゲールに凸関数をかけると、どうなるでしょうか。必要になるのは、イェンセンの不等式の条件付きの形です。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (条件付きイェンセンの不等式)">
                <p><InlineMath math="\varphi : \mathbb{R} \to \mathbb{R}" /> を凸関数とし、<InlineMath math="X" /> と <InlineMath math="\varphi(X)" /> が可積分であるとする。このとき部分シグマ加法族 <InlineMath math="\mathcal{G}" /> について次が成り立つ。</p>
                <BlockMath math="\varphi(E[X \mid \mathcal{G}]) \leq E[\varphi(X) \mid \mathcal{G}]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>凸関数は連続で、各有理点 <InlineMath math="q" /> で支持直線 <InlineMath math="\ell_q(x) = a_q x + b_q" /> をもち、<InlineMath math="\displaystyle \varphi(x) = \sup_q \ell_q(x)" /> である。<InlineMath math="\ell_q(X) \leq \varphi(X)" /> の条件付き期待値をとると、単調性と線形性より <InlineMath math="\ell_q(E[X \mid \mathcal{G}]) \leq E[\varphi(X) \mid \mathcal{G}]" /> がほとんど確実に成り立つ。<InlineMath math="q" /> は可算個だから、上限をとっても成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">不等式の形から、すぐに次の系が得られます。</p>

            <ContentBox type="corollary" title="Corollary 2.1-1 (凸関数による劣マルチンゲール)">
                <p><InlineMath math="M" /> がマルチンゲールで、<InlineMath math="\varphi" /> が凸関数、<InlineMath math="\varphi(M_t)" /> が可積分ならば、<InlineMath math="\varphi(M_t)" /> は劣マルチンゲールである。<InlineMath math="M" /> が劣マルチンゲールで <InlineMath math="\varphi" /> が単調非減少な凸関数の場合も同じである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="E[\varphi(M_t) \mid \mathcal{F}_s] \geq \varphi(E[M_t \mid \mathcal{F}_s])" /> である。右辺は、<InlineMath math="M" /> がマルチンゲールならば <InlineMath math="\varphi(M_s)" /> に等しく、劣マルチンゲールで <InlineMath math="\varphi" /> が非減少ならば <InlineMath math="\varphi(M_s)" /> 以上である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">たとえば <InlineMath math="|M_t|" />、<InlineMath math="M_t^2" />、<InlineMath math="(M_t - a)^+" /> は劣マルチンゲールになります。次に、賭け金を毎回変える操作を考えます。</p>

            <ContentBox type="example" title="Example 2.1-2 (賭けの戦略)">
                <p><InlineMath math="H_n" /> を <InlineMath math="n" /> 回目の賭け金とする。<InlineMath math="H_n" /> は <InlineMath math="n-1" /> 回目までの結果で決める。たとえば直前に負けたら賭け金を2倍にする戦略である。所持金の増減は <InlineMath math="(H \cdot S)_n = H_1 \xi_1 + \cdots + H_n \xi_n" /> で、各項の条件付き期待値は <InlineMath math="H_k E[\xi_k] = 0" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">この例の観察は、一般のマルチンゲールと有界な戦略に対して成り立ちます。</p>

            <ContentBox type="proposition" title="Proposition 2.1-2 (マルチンゲール変換)">
                <p>離散時間で、<InlineMath math="H_n" /> は有界で <InlineMath math="\mathcal{F}_{n-1}" /> 可測とし、<InlineMath math="\displaystyle (H \cdot X)_n = \sum_{k=1}^n H_k (X_k - X_{k-1})" /> とする。<InlineMath math="X" /> がマルチンゲールならば <InlineMath math="H \cdot X" /> もマルチンゲールである。<InlineMath math="H_n \geq 0" /> で <InlineMath math="X" /> が劣マルチンゲールならば <InlineMath math="H \cdot X" /> も劣マルチンゲールである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>取り出し性より</p>
                <BlockMath math="\begin{aligned} &E[(H \cdot X)_{n+1} - (H \cdot X)_n \mid \mathcal{F}_n] \\ &= H_{n+1} E[X_{n+1} - X_n \mid \mathcal{F}_n] \end{aligned}" />
                <p className="mt-2">となる。右辺は、<InlineMath math="X" /> がマルチンゲールならば <InlineMath math="0" />、劣マルチンゲールで <InlineMath math="H_{n+1} \geq 0" /> ならば非負である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公平な賭けは、どんな戦略をとっても公平なままです。有利にする方法はありません。これを積分の形にしたものが、第4章の確率積分です。</p>

            <ContentBox type="remark" title="名前の由来と注意">
                <p>マルチンゲールは、もとは負けるたびに賭け金を倍にする戦略の名前でした。なお、<InlineMath math="E[M_t]" /> が一定というだけではマルチンゲールではありません。定義は、過去のすべての情報で条件づけた等式を要求します。</p>
            </ContentBox>

            <p className="leading-relaxed">ここで用意した例と変換の方法は、次の節以降の証明で道具として使います。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>マルチンゲールは、条件付き期待値が現在の値に一致する適合過程である。</li>
                    <li>凸関数をかけると劣マルチンゲールになる。</li>
                    <li>1歩前の情報で決まる係数による変換は、性質を保つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
