import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LocallyConvexDuality() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">局所凸空間でもハーン＝バナッハの定理が使えるので、連続な線形汎関数は豊富にあります。この双対を使うと、第5章の弱位相と弱*位相を、同じ枠組みで統一的に理解できます。以下、<InlineMath math="X" /> は局所凸空間とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">拡張と分離</h2>
            <p className="leading-relaxed">連続な線形汎関数全体を <InlineMath math="X'" /> と書き、<InlineMath math="X" /> の<b>双対空間</b>といいます。</p>

            <ContentBox type="theorem" title="Theorem 11.3-1 (連続汎関数の拡張)">
                <p><InlineMath math="M" /> を <InlineMath math="X" /> の部分空間、<InlineMath math="f" /> を <InlineMath math="M" /> 上の連続な線形汎関数とする。<InlineMath math="f" /> は <InlineMath math="X'" /> の元に拡張できる。とくに <InlineMath math="x \ne 0" /> ならば <InlineMath math="F(x) \ne 0" /> となる <InlineMath math="F \in X'" /> がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 11.1-1 より <InlineMath math="M" /> 上で <InlineMath math="|f| \le q" /> となる連続セミノルム <InlineMath math="q = C\max p_i" /> がある。ハーン＝バナッハの定理（Theorem 4.1-1、複素の場合は実部に適用して <InlineMath math="F(x) = G(x) - iG(ix)" /> とする）により、<InlineMath math="X" /> 全体で <InlineMath math="|F| \le q" /> となる拡張がある。後半は、<InlineMath math="p(x) \ne 0" /> となる <InlineMath math="p" /> をとり、直線上の汎関数 <InlineMath math="tx \mapsto tp(x)" /> を拡張すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次に、凸集合の分離定理を述べます。</p>

            <ContentBox type="theorem" title="Theorem 11.3-2 (点と閉凸集合の分離)">
                <p><InlineMath math="C" /> を <InlineMath math="X" /> の空でない閉凸集合、<InlineMath math="x_0 \notin C" /> とする。<InlineMath math="f \in X'" /> と実数 <InlineMath math="c" /> があって、次が成り立つ。</p>
                <BlockMath math="\sup_{x \in C}\mathrm{Re}\,f(x) \le c < \mathrm{Re}\,f(x_0)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず実の場合を考える。平行移動して <InlineMath math="0 \in C" /> としてよい。<InlineMath math="C" /> は閉なので、<InlineMath math="x_0" /> の近傍で <InlineMath math="C" /> と交わらないものがある。そこで <InlineMath math="0" /> の凸で均衡な開近傍 <InlineMath math="U" /> を小さくとれば <InlineMath math="(x_0 + U) \cap (C + U) = \varnothing" /> となる。<InlineMath math="W = C + U" /> は <InlineMath math="0" /> を含む開凸集合で、そのミンコフスキー汎関数 <InlineMath math="\pi" /> は劣線形である。<InlineMath math="x_0 + U" /> は <InlineMath math="W" /> と交わらないので、<InlineMath math="\pi(x_0) > 1" /> である。直線 <InlineMath math="\mathbb{R}x_0" /> 上で <InlineMath math="g(tx_0) = t\pi(x_0)" /> は <InlineMath math="\pi" /> 以下なので、Theorem 4.1-1 により <InlineMath math="X" /> 全体で <InlineMath math="F \le \pi" /> となる拡張がある。<InlineMath math="U" /> 上で <InlineMath math="|F| \le 1" /> なので <InlineMath math="F" /> は連続である。<InlineMath math="C \subset W" /> 上で <InlineMath math="F \le 1 < F(x_0)" /> となる。複素の場合は <InlineMath math="f(x) = F(x) - iF(ix)" /> とする。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">部分空間に対しては、分離定理は次の形になります。</p>

            <ContentBox type="corollary" title="Corollary 11.3-1 (閉部分空間の判定)">
                <p>部分空間 <InlineMath math="M" /> の閉包は、<InlineMath math="M" /> 上で <InlineMath math="0" /> になるすべての <InlineMath math="f \in X'" /> の核の共通部分である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>閉包はこの共通部分に含まれる。<InlineMath math="x_0 \notin \overline{M}" /> ならば、分離定理より <InlineMath math="\mathrm{Re}\,f" /> が <InlineMath math="\overline{M}" /> 上で上に有界で <InlineMath math="x_0" /> で大きい <InlineMath math="f" /> がある。部分空間上で上に有界な線形汎関数は <InlineMath math="0" /> なので、<InlineMath math="f|_M = 0" />、<InlineMath math="f(x_0) \ne 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">局所凸性の仮定がどれほど重要かを、例で見ておきます。</p>

            <ContentBox type="example" title="Example 11.3-1 (双対が自明な空間)">
                <p>局所凸性がないと汎関数がないことがある。<InlineMath math="0 < p < 1" /> の <InlineMath math="L^p(0,1)" /> は、距離 <InlineMath math="\int|f-g|^p" /> で位相ベクトル空間になるが、凸な開集合は空集合と全体だけである。実際、<InlineMath math="0" /> を含む凸開集合 <InlineMath math="U" /> はある <InlineMath math="\{\int |g|^p < r\}" /> を含む。<InlineMath math="f \in L^p" /> に対し <InlineMath math="(0,1)" /> を <InlineMath math="\int |f|^p" /> が等分される <InlineMath math="n" /> 個の区間 <InlineMath math="I_k" /> に分け、<InlineMath math="g_k = n f 1_{I_k}" /> とすると、<InlineMath math="\int |g_k|^p = n^{p-1}\int |f|^p" /> である。<InlineMath math="n" /> が大きければ <InlineMath math="g_k \in U" /> で、<InlineMath math="f = (g_1 + \cdots + g_n)/n \in U" /> となる。したがって連続な線形汎関数 <InlineMath math="F" /> では <InlineMath math="\{|F| < 1\}" /> が全体になり、<InlineMath math="F = 0" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弱位相の一般論</h2>
            <p className="leading-relaxed">汎関数の族そのものから位相を作ります。</p>

            <ContentBox type="definition" title="Definition 11.3-1 (双対対と弱位相)">
                <p>ベクトル空間 <InlineMath math="X" /> と、<InlineMath math="X" /> 上の線形汎関数の部分空間 <InlineMath math="F" /> で点を分離するもの（<InlineMath math="x \ne 0" /> なら <InlineMath math="f(x) \ne 0" /> となる <InlineMath math="f \in F" /> がある）を考える。セミノルム <InlineMath math="x \mapsto |f(x)|" />（<InlineMath math="f \in F" />）が定める位相を <InlineMath math="\sigma(X,F)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.3-2 (弱位相と弱*位相)">
                <p><InlineMath math="X" /> がノルム空間ならば、<InlineMath math="\sigma(X, X^\ast)" /> が弱位相、<InlineMath math="\sigma(X^\ast, X)" /> が弱*位相である（Definition 5.4-1）。どちらも局所凸位相である。</p>
            </ContentBox>
            <p className="leading-relaxed">この位相の双対は、ちょうど <InlineMath math="F" /> になります。</p>

            <ContentBox type="lemma" title="Lemma 11.3-1 (有限個の汎関数)">
                <p>線形汎関数 <InlineMath math="g, f_1, \ldots, f_n" /> が <InlineMath math="\displaystyle |g(x)| \le C\max_i|f_i(x)|" /> を満たすならば、<InlineMath math="g" /> は <InlineMath math="f_1, \ldots, f_n" /> の1次結合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Phi(x) = (f_1(x), \ldots, f_n(x))" /> とする。不等式より <InlineMath math="\Phi(x) = 0" /> ならば <InlineMath math="g(x) = 0" /> なので、<InlineMath math="h(\Phi(x)) = g(x)" /> は <InlineMath math="\Phi" /> の像の上の線形汎関数として定まる。<InlineMath math="h" /> を <InlineMath math="\mathbb{K}^n" /> 全体に拡張すると <InlineMath math="\displaystyle h(z) = \sum c_iz_i" /> と書け、<InlineMath math="\displaystyle g = \sum c_if_i" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この補題と連続性の判定から、双対が決まります。</p>

            <ContentBox type="theorem" title="Theorem 11.3-3 (弱位相の双対)">
                <p><InlineMath math="(X, \sigma(X,F))" /> の双対空間は <InlineMath math="F" /> である。とくにノルム空間 <InlineMath math="X" /> について、<InlineMath math="X^\ast" /> の弱*位相で連続な線形汎関数は、<InlineMath math="X" /> の点での値 <InlineMath math="f \mapsto f(x)" /> に限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f \in F" /> が連続であることは定義による。<InlineMath math="g" /> が連続ならば Theorem 11.1-1 より <InlineMath math="|g| \le C\max|f_i|" /> なので、Lemma 11.3-1 より <InlineMath math="g \in F" /> である。後半は <InlineMath math="X^\ast" /> と <InlineMath math="F = J(X)" /> に適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">分離定理と合わせると、凸集合の閉包は、位相が違っても双対が同じなら一致することがわかります。</p>

            <ContentBox type="corollary" title="Corollary 11.3-2 (凸集合の閉包)">
                <p>局所凸空間 <InlineMath math="X" /> の凸集合 <InlineMath math="C" /> について、もとの位相の閉包と <InlineMath math="\sigma(X,X')" /> の閉包は一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>弱位相はもとの位相より弱いので、閉包は弱閉包に含まれる。<InlineMath math="x_0" /> がもとの閉包に属さなければ、Theorem 11.3-2 より <InlineMath math="f \in X'" /> で分離でき、<InlineMath math="\{\mathrm{Re}\,f > c\}" /> は <InlineMath math="x_0" /> の弱近傍で <InlineMath math="C" /> と交わらない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">応用として、2回双対の単位球の構造がわかります。</p>

            <ContentBox type="theorem" title="Theorem 11.3-4 (ゴールドスタインの定理)">
                <p>ノルム空間 <InlineMath math="X" /> の閉単位球 <InlineMath math="B_X" /> の像 <InlineMath math="J(B_X)" /> は、<InlineMath math="X^{\ast\ast}" /> の閉単位球の中で <InlineMath math="\sigma(X^{\ast\ast}, X^\ast)" /> について稠密である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="J(B_X)" /> の弱*閉包を <InlineMath math="C" /> とする。<InlineMath math="C" /> は <InlineMath math="B_{X^{\ast\ast}}" /> に含まれる凸集合である（<InlineMath math="B_{X^{\ast\ast}}" /> は弱*閉）。<InlineMath math="\xi \in B_{X^{\ast\ast}} \setminus C" /> があるとする。Theorem 11.3-2 を局所凸空間 <InlineMath math="(X^{\ast\ast}, \sigma(X^{\ast\ast},X^\ast))" /> に適用すると、Theorem 11.3-3 より分離する汎関数は <InlineMath math="f \in X^\ast" /> で与えられる。<InlineMath math="\displaystyle \sup_{x \in B_X}\mathrm{Re}\,f(x) = \|f\|" /> なので</p>
                <BlockMath math="\|f\| \le c < \mathrm{Re}\,\xi(f) \le \|f\|" />
                <p>となり矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な空間で、この稠密性を確かめます。</p>

            <ContentBox type="example" title={<span>Example 11.3-3 (<InlineMath math="c_0" /> と <InlineMath math="\ell^\infty" />)</span>}>
                <p><InlineMath math="X = c_0" /> では <InlineMath math="X^{\ast\ast} = \ell^\infty" /> である。任意の <InlineMath math="z \in \ell^\infty" />（<InlineMath math="\|z\| \le 1" />）は、打ち切り <InlineMath math="(z_1,\ldots,z_n,0,\ldots) \in B_{c_0}" /> の弱*極限である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="クレイン＝ミルマンの定理の一般形">
                <p>クレイン＝ミルマンの定理（Theorem 5.6-1）は、局所凸空間のコンパクトな凸集合に対してそのまま成り立ちます。証明で使ったのは、連続な線形汎関数が点を分離することだけだからです。確率測度の集合やアラオグルの定理の単位球など、多くの応用は弱*位相という局所凸位相の上で行われます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§11.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>局所凸空間でも、汎関数の拡張と凸集合の分離ができる（Theorem 11.3-1、Theorem 11.3-2）。</li>
                    <li>弱位相 <InlineMath math="\sigma(X,F)" /> の双対は <InlineMath math="F" /> である（Theorem 11.3-3）。</li>
                    <li>凸集合の閉包は双対だけで決まり、ゴールドスタインの定理が従う（Corollary 11.3-2、Theorem 11.3-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
