import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4196 } from '../figures/Figures';

export default function MartingaleConvergence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">有界で単調な数列は収束します。劣マルチンゲールは「平均的に増加する」過程なので、上に有界ならば収束しそうです。実際、平均の意味の弱い有界性だけで、ほとんどすべての道が収束します。</p>

            <p className="leading-relaxed">証明の考え方は独特です。収束しない数列は、ある2つの値の間を無限回往復します。ところが、往復のたびに安く買って高く売れば、いくらでも利益が出てしまいます。公平な賭けではそれができないので、往復の回数は有限です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">上向き横断の不等式</h2>

            <p className="leading-relaxed">§1.3で定めた上向き横断数を使います。時刻 <InlineMath math="N" /> までに区間 <InlineMath math="(a, b)" /> を下から上に渡った回数を <InlineMath math="U_N(a,b)" /> と書きます。</p>

            <ContentBox type="lemma" title="Lemma 2.3-1 (上向き横断の不等式)">
                <p><InlineMath math="X" /> を離散時間の劣マルチンゲール、<InlineMath math="a < b" /> とする。このとき次が成り立つ。</p>
                <BlockMath math="(b - a) E[U_N(a,b)] \leq E[(X_N - a)^+]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Y_n = (X_n - a)^+" /> は劣マルチンゲールで、<InlineMath math="X" /> の横断は <InlineMath math="Y" /> が <InlineMath math="0" /> から <InlineMath math="b - a" /> 以上に渡ることに当たる。<InlineMath math="H_k" /> は、<InlineMath math="Y" /> が <InlineMath math="0" /> になった次の回から <InlineMath math="b - a" /> 以上になる回まで <InlineMath math="1" />、それ以外は <InlineMath math="0" /> とする。<InlineMath math="H_k" /> は <InlineMath math="\mathcal{F}_{k-1}" /> 可測である。完了した横断ごとに利益は <InlineMath math="b - a" /> 以上で、未完了の分は非負だから、<InlineMath math="(H \cdot Y)_N \geq (b - a) U_N" /> である。<InlineMath math="(1 - H) \cdot Y" /> も劣マルチンゲールで平均は非負だから</p>
                <BlockMath math="E[Y_N - Y_0] \geq E[(H \cdot Y)_N] \geq (b - a) E[U_N]" />
                <p className="mt-2">となり、<InlineMath math="Y_0 \geq 0" /> より結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 2.3-1" caption={<>下の水準で買い、上の水準で売る戦略。1回の横断ごとに、区間の幅だけの利益が出る。</>}>
                <Fig4196 />
            </Figure>

            <p className="leading-relaxed">この不等式の右辺は、横断の回数を数える区間の取り方と終端の値だけで決まります。時刻をいくら延ばしても、終端の値の平均が有界なら回数は増えません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">収束定理</h2>

            <p className="leading-relaxed">不等式を使うと、収束定理はすぐに得られます。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (マルチンゲール収束定理)">
                <p><InlineMath math="X" /> を劣マルチンゲールとし、<InlineMath math="\displaystyle \sup_n E[X_n^+] < \infty" /> とする。このとき <InlineMath math="X_n" /> はある可積分な確率変数 <InlineMath math="X_\infty" /> にほとんど確実に収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>不等式の右辺は <InlineMath math="\displaystyle \sup_n E[X_n^+] + |a|" /> 以下だから、単調収束定理より <InlineMath math="U_\infty(a,b) < \infty" /> a.s. である。有理数 <InlineMath math="a < b" /> は可算個なので、確率 <InlineMath math="1" /> ですべての区間の横断回数が有限となり、<InlineMath math="X_n" /> は <InlineMath math="[-\infty, \infty]" /> の中で収束する。<InlineMath math="E|X_n| = 2 E[X_n^+] - E[X_n] \leq 2 E[X_n^+] - E[X_0]" /> は有界だから、ファトゥの補題より極限は可積分で、とくに有限である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">応用の多くは、次の非負の場合です。</p>

            <ContentBox type="corollary" title="Corollary 2.3-1 (非負優マルチンゲールの収束)">
                <p>非負の優マルチンゲール <InlineMath math="X_n" /> は、ある可積分な確率変数にほとんど確実に収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="-X_n" /> は劣マルチンゲールで、正の部分は <InlineMath math="0" /> である。定理を適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">収束はほとんど確実な意味であって、平均まで収束するとは限りません。次の例がその典型です。</p>

            <ContentBox type="example" title="Example 2.3-1 (倍々の賭け)">
                <p>独立な <InlineMath math="\eta_k" /> が <InlineMath math="0" /> と <InlineMath math="2" /> を確率 <InlineMath math="1/2" /> ずつでとるとし、<InlineMath math="M_n = \eta_1 \cdots \eta_n" /> とする。<InlineMath math="E M_n = 1" /> の非負マルチンゲールである。どこかで <InlineMath math="0" /> が出れば以後 <InlineMath math="0" /> だから、<InlineMath math="M_n \to 0" /> a.s. である。しかし <InlineMath math="E M_n = 1" /> は <InlineMath math="E[0] = 0" /> に収束しない。</p>
            </ContentBox>

            <p className="leading-relaxed">確率 <InlineMath math="2^{-n}" /> の非常にまれな事象に大きな値が集中していて、それが平均を保っているのです。この現象を排除する条件が、次の節の一様可積分性です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">右連続な修正</h2>

            <p className="leading-relaxed">横断の不等式は、§1.3の修正定理の仮定を確かめるのにも使えます。</p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (マルチンゲールの正則化)">
                <p><InlineMath math="(M_t)_{t \geq 0}" /> がマルチンゲールで確率連続ならば、道が右連続で左極限をもつ修正が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D" /> を非負の2進有理数、<InlineMath math="T" /> を正の整数とする。<InlineMath math="D \cap [0,T]" /> の有限部分集合ごとに、<InlineMath math="|M|" /> の最大不等式と横断の不等式が使え、右辺は <InlineMath math="E|M_T|" /> と <InlineMath math="a, b" /> だけで決まる。集合を増やして極限をとると、<InlineMath math="D \cap [0,T]" /> 上で <InlineMath math="M" /> は確率 <InlineMath math="1" /> で有界で、横断回数は有限である。Theorem 1.3-2 を適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">フィルトレーションが零集合をすべて含むならば、この修正も適合し、同じマルチンゲールになります。以後、連続時間のマルチンゲールは、右連続な道をもつものを選んで考えます。</p>

            <ContentBox type="remark" title="収束の定理の見方">
                <p>収束定理は、有界な単調数列の収束を確率の世界に移したものと見ることができます。独立な項の級数についてのコルモゴロフの収束定理も、部分和がマルチンゲールであることを使って導けます。</p>
            </ContentBox>

            <p className="leading-relaxed">収束定理は仮定が弱い代わりに、平均の収束までは保証しません。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>上向き横断の不等式は、往復の回数の平均を終端の値で抑える。</li>
                    <li>正の部分の平均が有界な劣マルチンゲールは、概収束する。</li>
                    <li>確率連続なマルチンゲールは、右連続で左極限をもつ修正をもつ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
