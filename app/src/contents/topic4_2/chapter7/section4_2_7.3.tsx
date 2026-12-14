import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RungeApproximationTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">円板上の正則関数はべき級数の部分和、つまり多項式で近似できます。円板でない領域ではどうでしょうか。ルンゲの定理は、有理関数ならば常に近似でき、多項式で近似できるかは領域の「穴」で決まることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">テイラー展開は、中心の周りの円板という形の集合では強力ですが、穴のある集合では使えないことがあります。多項式より広い、有理関数を使うことで、この制限を取り払います。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">有理関数による近似</h2>
            <p className="leading-relaxed">まず、コンパクト集合の外側を通る経路でコーシーの積分公式を作ります。</p>

            <ContentBox type="lemma" title="Lemma 7.3-1 (コンパクト集合を囲む積分公式)">
                <p><InlineMath math="K" /> を開集合 <InlineMath math="U" /> に含まれるコンパクト集合とする。<InlineMath math="U \setminus K" /> 内の有限個の線分 <InlineMath math="\sigma_1, \ldots, \sigma_N" /> があって、すべての <InlineMath math="f \in \mathcal{O}(U)" /> と <InlineMath math="z \in K" /> に対して次が成り立つ。</p>
                <BlockMath math="f(z) = \sum_{j=1}^N \frac{1}{2\pi i}\int_{\sigma_j}\frac{f(\zeta)}{\zeta - z}\,d\zeta" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>1辺 <InlineMath math="d" /> の正方形の格子をとり、<InlineMath math="\sqrt2\,d" /> が <InlineMath math="K" /> と <InlineMath math="\mathbb{C}\setminus U" /> の距離より小さいとする。<InlineMath math="K" /> と交わる閉正方形 <InlineMath math="Q_k" /> は有限個で、<InlineMath math="U" /> に含まれる。各 <InlineMath math="Q_k" /> の周を正の向きにたどる積分を足すと、2つの正方形が共有する辺は打ち消し合う。残る辺を <InlineMath math="\sigma_j" /> とする。残る辺は片側の正方形が <InlineMath math="K" /> と交わらないので、<InlineMath math="K" /> と交わらない。<InlineMath math="z" /> がある <InlineMath math="Q_k" /> の内部にあれば、コーシーの積分公式とコーシーの定理より和は <InlineMath math="f(z)" /> になる。格子線上の <InlineMath math="z" /> については連続性による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">積分をリーマン和で置き換えると、有理関数が現れます。残る問題は極の位置を動かすことです。</p>

            <ContentBox type="lemma" title="Lemma 7.3-2 (極の移動)">
                <p><InlineMath math="V" /> を <InlineMath math="\hat{\mathbb{C}} \setminus K" /> の連結成分、<InlineMath math="b \in V" /> とする。任意の <InlineMath math="a \in V" /> に対し、<InlineMath math="1/(z-a)" /> は <InlineMath math="K" /> 上で、極が <InlineMath math="b" /> のみの有理関数で一様近似できる（<InlineMath math="b = \infty" /> のときは多項式）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A" /> を主張が成り立つ有限の <InlineMath math="a \in V" /> の全体とする。近似できる関数の全体は、和、積、一様極限で閉じる。<InlineMath math="a \in A" /> と <InlineMath math="|c - a| < \mathrm{dist}(a, K)" /> なる <InlineMath math="c" /> に対し</p>
                <BlockMath math="\frac{1}{z - c} = \sum_{n=0}^\infty \frac{(c-a)^n}{(z-a)^{n+1}}" />
                <p>は <InlineMath math="K" /> 上一様収束するので <InlineMath math="c \in A" /> である。逆に <InlineMath math="c \in V" /> が <InlineMath math="A" /> の点の極限なら、十分近い <InlineMath math="a \in A" /> について <InlineMath math="|c - a| < \mathrm{dist}(a,K)" /> だから <InlineMath math="c \in A" /> である。よって <InlineMath math="A" /> は <InlineMath math="V \setminus \{\infty\}" /> で開かつ閉である。</p>
                <p>空でないことを示す。<InlineMath math="b \ne \infty" /> なら <InlineMath math="b \in A" /> である。<InlineMath math="b = \infty" /> なら、<InlineMath math="\displaystyle |a| > \max_K|z|" /> のとき <InlineMath math="\displaystyle 1/(z-a) = -\sum z^n/a^{n+1}" /> が <InlineMath math="K" /> 上一様収束するので <InlineMath math="a \in A" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">積分公式から有理関数の近似が得られ、極の位置はかなり自由に動かせることがわかりました。どこまで動かせるかは、補集合の連結成分で決まります。</p>

            <p className="leading-relaxed">2つの補題を合わせます。</p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (ルンゲの定理)">
                <p><InlineMath math="K" /> をコンパクト集合、<InlineMath math="E \subset \hat{\mathbb{C}} \setminus K" /> は <InlineMath math="\hat{\mathbb{C}} \setminus K" /> のすべての連結成分と交わるとする。<InlineMath math="K" /> の近傍で正則な <InlineMath math="f" /> は、極が <InlineMath math="E" /> に含まれる有理関数により <InlineMath math="K" /> 上で一様近似できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 7.3-1 の各積分は、<InlineMath math="\zeta" /> と <InlineMath math="z" /> の距離が下から抑えられるので、リーマン和により <InlineMath math="z \in K" /> について一様に近似できる。リーマン和は <InlineMath math="c/(\zeta_k - z)" /> の和である。各 <InlineMath math="\zeta_k" /> は <InlineMath math="\hat{\mathbb{C}} \setminus K" /> のある成分に属し、そこに <InlineMath math="E" /> の点 <InlineMath math="b" /> がある。Lemma 7.3-2 より極を <InlineMath math="b" /> に移せる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">穴がなければ、極をすべて無限遠に追いやれます。</p>

            <ContentBox type="corollary" title="Corollary 7.3-1 (多項式近似)">
                <p><InlineMath math="\hat{\mathbb{C}} \setminus K" /> が連結ならば、<InlineMath math="K" /> の近傍で正則な関数は <InlineMath math="K" /> 上で多項式により一様近似できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="E = \{\infty\}" /> として Theorem 7.3-1 を適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">穴があると、多項式では近似できません。</p>

            <ContentBox type="example" title={<span>Example 7.3-1 (円周上の <InlineMath math="1/z" />)</span>}>
                <p><InlineMath math="K = \{|z| = 1\}" /> では、<InlineMath math="\oint 1/z\,dz = 2\pi i" /> だが、多項式の積分は <InlineMath math="0" /> である。一様近似できれば積分も収束するはずなので、<InlineMath math="1/z" /> は多項式で近似できない。極 <InlineMath math="0" /> を許せば、<InlineMath math="1/z" /> 自身がある。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">近似できるかどうかは、集合の形、とくに穴の有無と関係していました。この関係を、領域の位相的な性質の言葉で述べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">単連結性との関係</h2>
            <p className="leading-relaxed">領域全体での近似可能性は、単連結性を特徴づけます。</p>

            <ContentBox type="theorem" title="Theorem 7.3-2 (単連結領域の多項式近似)">
                <p><InlineMath math="D" /> が単連結領域ならば、任意の <InlineMath math="f \in \mathcal{O}(D)" /> は多項式の列で <InlineMath math="D" /> 上広義一様近似できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="\hat{\mathbb{C}} \setminus D" /> は連結である。そうでなければ、<InlineMath math="\infty" /> を含まない側のコンパクトな部分 <InlineMath math="A \subset \mathbb{C}\setminus D" /> がある。Lemma 7.3-1 の格子の構成を <InlineMath math="A" /> に適用すると、<InlineMath math="D" /> 内の閉折れ線の組で <InlineMath math="A" /> の点 <InlineMath math="a" /> を回転数 <InlineMath math="1" /> で回るものが得られ、<InlineMath math="\oint dz/(z-a) \ne 0" /> となる。これは単連結領域のコーシーの定理に反する。</p>
                <p>次に <InlineMath math="K_n = \{|z| \le n, \mathrm{dist}(z, \mathbb{C}\setminus D) \ge 1/n\}" /> とする。<InlineMath math="\hat{\mathbb{C}}\setminus K_n" /> の各成分は <InlineMath math="\hat{\mathbb{C}} \setminus D" /> の点を含む。実際、除かれる点は <InlineMath math="|z| > n" /> か、<InlineMath math="D" /> の外の点を中心とする半径 <InlineMath math="1/n" /> の円板にあり、その円板や外部は <InlineMath math="K_n" /> と交わらない。<InlineMath math="\hat{\mathbb{C}}\setminus D" /> は連結なので、成分はただ1つである。Corollary 7.3-1 より、<InlineMath math="|f - q_n| < 1/n" />（<InlineMath math="K_n" /> 上）となる多項式 <InlineMath math="q_n" /> がある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">逆に、多項式近似がすべての <InlineMath math="f" /> でできれば、閉曲線の積分が常に <InlineMath math="0" /> となり、単連結性が従います。ルンゲの定理は、直感に反する例も生み出します。</p>

            <ContentBox type="example" title="Example 7.3-2 (各点収束の病理)">
                <p>各点で次の極限をもつ多項式の列 <InlineMath math="q_n" /> が存在する。<InlineMath math="q_n(0) \to 1" />、<InlineMath math="z \ne 0" /> では <InlineMath math="q_n(z) \to 0" />。実際、次の3つの部分の和を <InlineMath math="K_n" /> とする。原点1点、線分 <InlineMath math="[1/n, n]" />、そして <InlineMath math="|z| \le n" /> のうち半直線 <InlineMath math="[0,\infty)" /> から <InlineMath math="1/n" /> 以上離れた部分である。3つは互いに離れ、<InlineMath math="\hat{\mathbb{C}} \setminus K_n" /> は連結である。原点の近くで <InlineMath math="1" />、残りの近くで <InlineMath math="0" /> となる正則関数に Corollary 7.3-1 を使い、<InlineMath math="K_n" /> 上の誤差が <InlineMath math="1/n" /> 未満の <InlineMath math="q_n" /> をとる。各点 <InlineMath math="z \ne 0" /> は大きな <InlineMath math="n" /> で後の2つの部分に入る。極限関数は原点で不連続で、収束は広義一様でない。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="メルゲリャンの定理">
                <p>ルンゲの定理は <InlineMath math="K" /> の近傍で正則な関数を扱いました。メルゲリャンは1951年に、補集合が連結なコンパクト集合上で連続かつ内部で正則な関数なら、多項式で一様近似できることを示しました。<InlineMath math="K" /> が線分の場合はワイエルシュトラスの多項式近似定理になります。</p>
            </ContentBox>
            <p className="leading-relaxed">正則関数は有理関数で近似でき、多項式で足りるかどうかは穴の有無で決まります。この定理は、次節で大域的な関数を作るときの道具になります。</p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>コンパクト集合上の正則関数は有理関数で一様近似でき、極の位置は成分ごとに選べる（Theorem 7.3-1）。</li>
                    <li>補集合が連結なら多項式で近似できる（Corollary 7.3-1）。</li>
                    <li>単連結領域では多項式が広義一様収束の意味で稠密である（Theorem 7.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
