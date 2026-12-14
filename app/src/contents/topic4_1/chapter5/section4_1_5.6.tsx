import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_6_1 } from '../figures/Figures';

export default function KreinMilmanTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">三角形の内部の点は、3つの頂点の重み付き平均として書けます。凸集合が「角の点」から再現できるというこの性質は、無限次元のコンパクト凸集合でも成り立ちます。本節では、この事実であるクレイン＝ミルマンの定理を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">端点</h2>
            <p className="leading-relaxed">他の2点の間に挟まれない点が、凸集合の角の点です。</p>

            <ContentBox type="definition" title="Definition 5.6-1 (端点と端集合)">
                <p><InlineMath math="K" /> をベクトル空間の凸集合とする。空でない部分集合 <InlineMath math="E \subset K" /> が<b>端集合（extreme set）</b>であるとは、<InlineMath math="x, y \in K" />、<InlineMath math="0 < t < 1" />、<InlineMath math="(1-t)x + ty \in E" /> ならば <InlineMath math="x, y \in E" /> となることをいう。1点からなる端集合 <InlineMath math="\{e\}" /> の点 <InlineMath math="e" /> を<b>端点（extreme point）</b>といい、端点全体を <InlineMath math="\mathrm{ext}\, K" /> で表す。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.6-1 (正方形と円板)">
                <p>正方形 <InlineMath math="[-1,1]^2" /> の端点は4つの頂点で、各辺は端集合である。閉円板 <InlineMath math="\{x \in \mathbb{R}^2 \mid \|x\|_2 \le 1\}" /> の端点は円周上のすべての点である。開円板には端点がない。</p>
            </ContentBox>

            <Figure label="Figure 5.6-1" caption={<>正方形と閉円板の端点。</>}>
                <Fig5_6_1 />
            </Figure>
            <p className="leading-relaxed">定理を <InlineMath math="X^*" /> の弱*位相でも使えるようにするため、この位相での分離定理を用意します。有限次元への射影に帰着できます。</p>

            <ContentBox type="lemma" title="Lemma 5.6-1 (弱*位相での分離)">
                <p><InlineMath math="C \subset X^*" /> を弱*閉な凸集合、<InlineMath math="f_0 \notin C" /> とする。このとき <InlineMath math="x \in X" /> で、次を満たすものが存在する。</p>
                <BlockMath math="\mathrm{Re}\, f_0(x) > \sup_{f \in C} \mathrm{Re}\, f(x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C" /> は弱*閉なので、<InlineMath math="x_1, \ldots, x_n \in X" /> と <InlineMath math="\varepsilon > 0" /> で、<InlineMath math="|f(x_i) - f_0(x_i)| < \varepsilon" />（全 <InlineMath math="i" />）を満たす <InlineMath math="f" /> が <InlineMath math="C" /> にないようにとれる。<InlineMath math="A : X^* \to \mathbb{K}^n" /> を <InlineMath math="Af = (f(x_1), \ldots, f(x_n))" /> とすると、点 <InlineMath math="Af_0" /> は凸集合 <InlineMath math="A(C)" /> の閉包に属さない。有限次元の分離定理（Theorem 4.2-2 (2)）より、<InlineMath math="\mathbb{K}^n" /> 上の線形汎関数 <InlineMath math="\displaystyle \lambda(v) = \sum c_i v_i" /> で <InlineMath math="\displaystyle \mathrm{Re}\,\lambda(Af_0) > \sup_C \mathrm{Re}\,\lambda(Af)" /> となるものがある。<InlineMath math="\displaystyle x = \sum c_i x_i" /> とおけば <InlineMath math="\lambda(Af) = f(x)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">以下の定理で、<InlineMath math="E" /> はノルム空間（ノルム位相）または双対空間（弱*位相）を表します。どちらの場合も、点と閉凸集合は「連続な実線形汎関数」で分離できます。前者は Theorem 4.2-2、後者は Lemma 5.6-1 です。</p>

            <ContentBox type="theorem" title="Theorem 5.6-1 (クレイン＝ミルマンの定理)">
                <p><InlineMath math="K" /> を <InlineMath math="E" /> の空でないコンパクト凸集合とする。このとき <InlineMath math="\mathrm{ext}\, K \neq \emptyset" /> であり、<InlineMath math="K" /> は端点の凸包の閉包に一致する。</p>
                <BlockMath math="K = \overline{\mathrm{conv}}\,(\mathrm{ext}\, K)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>端点の存在。</b> <InlineMath math="K" /> の閉な端集合全体を包含の逆向きに順序づける。全順序な族の共通部分は、コンパクト性（有限交叉性）より空でなく、また閉な端集合である。ツォルンの補題より、<InlineMath math="K" /> の閉端集合 <InlineMath math="F" /> には、<InlineMath math="F" /> に含まれる極小の閉端集合 <InlineMath math="F_0" /> がある。<InlineMath math="F_0" /> が2点 <InlineMath math="a \ne b" /> を含むとする。連続な実線形汎関数 <InlineMath math="\ell" /> で <InlineMath math="\ell(a) \ne \ell(b)" /> のものをとる。<InlineMath math="\displaystyle F_1 = \{ y \in F_0 \mid \ell(y) = \max_{F_0}\ell \}" /> は空でない閉集合である。<InlineMath math="(1-t)x + ty \in F_1" />（<InlineMath math="x, y \in K" />）ならば、<InlineMath math="F_0" /> は端集合なので <InlineMath math="x, y \in F_0" /> であり、<InlineMath math="\ell" /> の最大性から <InlineMath math="\ell(x) = \ell(y) = \max" /> となる。よって <InlineMath math="F_1" /> は端集合で、<InlineMath math="F_0" /> より真に小さい。これは極小性に反する。したがって <InlineMath math="F_0" /> は1点で、端点である。</p>
                <p><b>凸包。</b> <InlineMath math="C" /> を <InlineMath math="\mathrm{ext}\,K" /> の凸包の閉包とすると <InlineMath math="C \subset K" /> である。<InlineMath math="x_0 \in K \setminus C" /> があるとする。分離定理より連続な実線形汎関数 <InlineMath math="\ell" /> で <InlineMath math="\displaystyle \ell(x_0) > \sup_C \ell" /> となるものがある。<InlineMath math="\displaystyle F = \{ y \in K \mid \ell(y) = \max_K \ell \}" /> は閉端集合なので、前半の議論で <InlineMath math="F" /> は端点 <InlineMath math="e" /> を含み、<InlineMath math="e" /> は <InlineMath math="K" /> の端点である。ところが <InlineMath math="\displaystyle \ell(e) = \max_K \ell \ge \ell(x_0) > \sup_C \ell" /> となり、<InlineMath math="e \in C" /> に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">有限次元の例で確かめます。</p>

            <ContentBox type="example" title="Example 5.6-2 (確率ベクトル)">
                <p><InlineMath math="\displaystyle K = \{ p \in \mathbb{R}^n \mid p_i \ge 0, \sum p_i = 1 \}" /> の端点は標準単位ベクトル <InlineMath math="e_1, \ldots, e_n" /> であり、<InlineMath math="\displaystyle p = \sum p_i e_i" /> は端点の凸結合である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">双対空間の単位球への応用</h2>
            <p className="leading-relaxed">バナッハ＝アラオグルの定理と組み合わせると、双対空間の閉単位球には常に端点があります。これは、ある空間が「何かの双対」になれるかどうかの判定に使えます。</p>

            <ContentBox type="corollary" title="Corollary 5.6-1 (双対の単位球の端点)">
                <p>ノルム空間 <InlineMath math="X" /> に対して、<InlineMath math="B_{X^*}" /> は端点の凸包の弱*閉包に一致する。とくに端点をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="B_{X^*}" /> は弱*コンパクト（Theorem 5.4-1）な凸集合なので、Theorem 5.6-1 を適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この系の対偶を使うと、次のことがわかります。</p>

            <ContentBox type="example" title="Example 5.6-3 (双対空間でない空間)">
                <p><InlineMath math="c_0" /> の閉単位球には端点がない。実際 <InlineMath math="x \in B_{c_0}" /> に対し <InlineMath math="|x_N| < 1/2" /> となる <InlineMath math="N" /> があり、<InlineMath math="y = x + e_N/2" />、<InlineMath math="z = x - e_N/2" /> は <InlineMath math="B_{c_0}" /> に属して <InlineMath math="x = (y+z)/2" /> となる。したがって Corollary 5.6-1 より、<InlineMath math="c_0" /> はどのノルム空間の双対とも等長同型でない。<InlineMath math="L^1(0,1)" /> の閉単位球にも端点がない。<InlineMath math="\|f\|_1 < 1" /> の点は明らかに端点でない。<InlineMath math="\|f\|_1 = 1" /> ならば <InlineMath math="\displaystyle \int_0^c |f| = 1/2" /> となる <InlineMath math="c" /> があり、<InlineMath math="g = 2f 1_{(0,c)}" /> と <InlineMath math="h = 2f 1_{(c,1)}" /> はノルム <InlineMath math="1" /> の異なる元で <InlineMath math="f = (g+h)/2" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">端点がわかると、線形な量の最大化は端点で調べれば済みます。</p>

            <ContentBox type="proposition" title="Proposition 5.6-1 (最大値原理)">
                <p><InlineMath math="K" /> をコンパクト凸集合、<InlineMath math="\ell" /> を連続な実線形汎関数とする。<InlineMath math="\ell" /> の <InlineMath math="K" /> 上の最大値は、ある端点でとられる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>最大値をとる点全体 <InlineMath math="F" /> は閉な端集合である。Theorem 5.6-1 の証明の前半より <InlineMath math="F" /> は端点を含む。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この原理は、線形計画法で最適解を頂点から探す方法の根拠です。</p>

            <ContentBox type="remark" title="積分表示への発展">
                <p>クレイン＝ミルマンの定理は、「端点の凸結合の極限」という形の表示を与えます。これを積分の形に精密化したのがショケの定理で、コンパクト凸集合の点を端点上の確率測度の重心として表します。不変測度をエルゴード的な測度に分解する定理は、その代表的な応用です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>端点は、他の2点の内分点として書けない点である（Definition 5.6-1）。</li>
                    <li>コンパクト凸集合は端点の閉凸包である（Theorem 5.6-1）。</li>
                    <li>双対空間の閉単位球は端点をもつので、<InlineMath math="c_0" /> はどの空間の双対でもない。</li>
                    <li>連続な線形な量の最大値は端点でとられる（Proposition 5.6-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
