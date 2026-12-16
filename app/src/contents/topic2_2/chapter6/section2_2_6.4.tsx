import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MultivariableExtremeValueExamples() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節までは2変数関数の極値判定を中心に見ましたが、ヘッセ行列の理論は2変数にとどまりません。
                データサイエンスや機械学習の文脈では、数千・数万変数の関数の最適化（極小値の探索）が日常的に行われます。
                本節では、3変数以上の関数の極値判定の具体例と、ヘッセ行列が不定値となる「鞍点」の例を観察します。
                高次元空間の構造を線形代数を通じて理解しましょう。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">3変数関数の極値問題</h2>

            <ContentBox type="example" title="Example 6.4-1 (3変数以上の関数への極値判定の適用例)">
                <p className="leading-relaxed">
                    関数 <InlineMath math="f(x, y, z) = x^2 + y^2 + z^2 + xy + xz + yz - 3x - 3y - 3z" /> の極値を求めよ。
                </p>
                <p className="leading-relaxed mt-2">
                    <strong>Step 1: 臨界点を求める</strong><br />
                    1階偏導関数を <InlineMath math="0" /> とおく：
                </p>
                <BlockMath math="\begin{aligned} 
                f_x &= 2x + y + z - 3 = 0 \\
                f_y &= x + 2y + z - 3 = 0 \\
                f_z &= x + y + 2z - 3 = 0 
                \end{aligned}" />
                <p className="leading-relaxed">
                    これを解くと、対称性から <InlineMath math="x = y = z = 1" /> が唯一の臨界点である。<InlineMath math="(a, b, c) = (1, 1, 1)" />。
                </p>

                <p className="leading-relaxed mt-2">
                    <strong>Step 2: ヘッセ行列を計算する</strong><br />
                    すべての2階偏導関数は定数となる：
                </p>
                <BlockMath math="f_{xx} = 2, \quad f_{yy} = 2, \quad f_{zz} = 2" />
                <BlockMath math="f_{xy} = 1, \quad f_{yz} = 1, \quad f_{zx} = 1" />
                <p className="leading-relaxed">
                    したがって、ヘッセ行列 <InlineMath math="H" /> は
                </p>
                <BlockMath math="H = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}" />

                <p className="leading-relaxed mt-2">
                    <strong>Step 3: 行列の定値性を判定する</strong><br />
                    固有方程式 <InlineMath math="\det(H - \lambda I) = 0" /> を解いて固有値を求める。
                </p>
                <BlockMath math="\begin{vmatrix} 2-\lambda & 1 & 1 \\ 1 & 2-\lambda & 1 \\ 1 & 1 & 2-\lambda \end{vmatrix} = (4 - \lambda)(1 - \lambda)^2 = 0" />
                <p className="leading-relaxed">
                    固有値は <InlineMath math="\lambda_1 = 4" />（重複度1）、<InlineMath math="\lambda_2 = \lambda_3 = 1" />（重複度2）である。
                    すべての固有値が正（<InlineMath math="\lambda > 0" />）であるため、行列 <InlineMath math="H" /> は<strong>正定値</strong>である。
                </p>
                <p className="leading-relaxed mt-2">
                    <strong>結論：</strong> Theorem 6.2-1 より、関数 <InlineMath math="f" /> は点 <InlineMath math="(1, 1, 1)" /> で<strong>極小値</strong>をとる。<br />
                    極小値は <InlineMath math="f(1, 1, 1) = 3 + 3 - 9 = -3" /> である。
                </p>
            </ContentBox>

            <p>
                固有値を求める代わりに、行列の首座小行列式（しゅざしょうぎょうれつしき）の符号を調べるだけで定値性が判定できます。この方法は線形代数での結果にそのまま基づいています。
            </p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (シルベスターの判定条件)">
                <p><InlineMath math="n" /> 次の実対称行列 <InlineMath math="H" /> について、左上の <InlineMath math="k \times k" /> 部分行列の行列式を <InlineMath math="D_k" />（首座小行列式）とする。<InlineMath math="H" /> が正定値であることは、すべての <InlineMath math="k" /> で <InlineMath math="D_k > 0" /> であることと同値であり、<InlineMath math="H" /> が負定値であることは、すべての <InlineMath math="k" /> で <InlineMath math="(-1)^kD_k > 0" /> であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正定値についての主張は、2-1 線形代数学II の Theorem 12.2-2（シルベスターの判定法）である。負定値については、<InlineMath math="H" /> が負定値であることは <InlineMath math="-H" /> が正定値であることと同値であり、<InlineMath math="-H" /> の左上 <InlineMath math="k \times k" /> 小行列の行列式は <InlineMath math="(-1)^kD_k" /> であるから、<InlineMath math="-H" /> に正定値の判定法を適用すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                判定法を、先ほどの3変数の例に適用してみます。
            </p>

            <ContentBox type="example" title="Example 6.4-2 (首座小行列式による判定)">
                <p>Example 6.4-1 のヘッセ行列 <InlineMath math="H = \begin{pmatrix}2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2\end{pmatrix}" /> では、<InlineMath math="D_1 = 2" />、<InlineMath math="D_2 = \begin{vmatrix}2 & 1 \\ 1 & 2\end{vmatrix} = 3" />、<InlineMath math="D_3 = \det H = 4" /> とすべて正であるから、Proposition 6.4-1 より <InlineMath math="H" /> は正定値である。固有方程式を解かずに、極小であることが判定できた。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">鞍点の例と最大・最小問題</h2>

            <ContentBox type="example" title="Example 6.4-3 (ヘッセ行列が不定値となる鞍点の例)">
                <p className="leading-relaxed">
                    関数 <InlineMath math="g(x, y, z) = x^2 - y^2 - z^2" /> の原点 <InlineMath math="(0, 0, 0)" /> における挙動を調べる。
                </p>
                <p className="leading-relaxed mt-2">
                    <InlineMath math="\nabla g(0,0,0) = (0, 0, 0)" /> なので原点は臨界点である。
                    ヘッセ行列は
                </p>
                <BlockMath math="H = \begin{pmatrix} 2 & 0 & 0 \\ 0 & -2 & 0 \\ 0 & 0 & -2 \end{pmatrix}" />
                <p className="leading-relaxed">
                    この行列はすでに対角行列であり、固有値は対角成分そのもの、すなわち <InlineMath math="2, -2, -2" /> である。
                    正の固有値と負の固有値が混在しているため、<InlineMath math="H" /> は<strong>不定値</strong>である。
                </p>
                <p className="leading-relaxed mt-2">
                    したがって、原点は<strong>鞍点</strong>である。
                    幾何学的には、<InlineMath math="x" /> 軸方向には上に凸（増加）であるが、<InlineMath math="y" /> 軸や <InlineMath math="z" /> 軸方向には下に凸（減少）しており、
                    「多次元空間での鞍」を形成している。
                </p>
            </ContentBox>

            <p>
                ここまでは臨界点の判定を扱ってきましたが、最大値・最小値を求めたいときは、境界上の点も調べる必要があります。
            </p>

            <ContentBox type="example" title="Example 6.4-4 (閉領域上の最大・最小)">
                <p><InlineMath math="f(x,y) = x^2 + xy + y^2" /> の閉円板 <InlineMath math="x^2 + y^2 \leq 1" /> 上の最大値・最小値を求める。内部の臨界点は <InlineMath math="f_x = 2x + y = 0" />、<InlineMath math="f_y = x + 2y = 0" /> より原点のみで、<InlineMath math="f(0,0) = 0" /> である。境界上では <InlineMath math="x = \cos t" />、<InlineMath math="y = \sin t" /> とおくと <InlineMath math="f = 1 + \sin t\cos t = 1 + \dfrac{1}{2}\sin 2t" /> であり、<InlineMath math="\dfrac{1}{2}" /> から <InlineMath math="\dfrac{3}{2}" /> の間の値をとる。したがって最大値は <InlineMath math="\dfrac{3}{2}" />、最小値は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <p>
                この例で、内部と境界の両方を調べる理由を補足します。
            </p>

            <ContentBox type="remark" title="最大・最小は内部と境界で探す">
                <p>有界閉集合上の連続関数は必ず最大値と最小値をとります。これは1変数の最大値・最小値の定理の多変数版であり、位相的な性質（コンパクト性）に基づく結果で、位相空間論で一般的に扱います。この事実により、最大値・最小値は「内部の臨界点」か「境界上の点」のどちらかでとられることが分かるので、両方の候補を比較すれば確定します。</p>
            </ContentBox>



            <p className="leading-relaxed">
                以上で「多変数の具体的な例題」の説明を終えます。最後に、この節の要点を振り返っておきます。次の第7章では「ラグランジュの未定乗数法」を学びます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>3変数以上の関数でも、ヘッセ行列の定値性（固有値の符号）によって極値を判定できる（Example 6.4-1）。</li>
                    <li>固有値を直接求める代わりに、シルベスターの判定条件（首座小行列式の符号）を用いるのが実用的である（Proposition 6.4-1）。</li>
                    <li>固有値の符号が混在する臨界点は多次元の鞍点であり、ある方向には極小、別の方向には極大のように振る舞う（Example 6.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
