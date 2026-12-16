import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HelmholtzDecomposition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §3.4 では、回転が <InlineMath math="\mathbf{0}" /> の場が星形領域ではスカラーポテンシャルの勾配として書けることを示しました。本節では、その対になる結果として、発散が <InlineMath math="0" /> の場がベクトルポテンシャルの回転として書けることを示します。さらに、これらを組み合わせて、ベクトル場を渦のない成分と湧き出しのない成分に分解するヘルムホルツの分解定理を述べます。本トピックの締めくくりとして、Chapter 1 の恒等式と積分定理がここで一つにまとまります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベクトルポテンシャル</h2>

            <p>
                まず用語を定義します。
            </p>

            <ContentBox type="definition" title="Definition 7.4-1 (渦なし場・湧き出しなし場・ベクトルポテンシャル)">
                <p><InlineMath math="U \subset \mathbb{R}^3" /> を開集合、<InlineMath math="\mathbf{F}" /> を <InlineMath math="U" /> 上の <InlineMath math="C^1" /> 級ベクトル場とする。</p>
                <p className="mt-2">(1) <InlineMath math="\mathrm{rot}\,\mathbf{F} = \mathbf{0}" /> のとき、<InlineMath math="\mathbf{F}" /> を<b>渦なし場（層状場、irrotational field）</b>という。</p>
                <p className="mt-2">(2) <InlineMath math="\mathrm{div}\,\mathbf{F} = 0" /> のとき、<InlineMath math="\mathbf{F}" /> を<b>湧き出しなし場（管状場、ソレノイダル場、solenoidal field）</b>という。</p>
                <p className="mt-2">(3) <InlineMath math="C^1" /> 級ベクトル場 <InlineMath math="\mathbf{A}" /> で <InlineMath math="\mathrm{rot}\,\mathbf{A} = \mathbf{F}" /> をみたすものを、<InlineMath math="\mathbf{F}" /> の<b>ベクトルポテンシャル（vector potential）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 7.4-1 (渦なし場と湧き出しなし場の例)">
                <p>(1) <InlineMath math="\nabla(xyz) = (yz, xz, xy)" /> は、Theorem 1.4-1 より回転が <InlineMath math="\mathbf{0}" /> なので渦なし場である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbf{F} = (-y, x, 0)" /> は <InlineMath math="\mathrm{div}\,\mathbf{F} = 0" /> なので湧き出しなし場である。<InlineMath math="\mathbf{A} = (0, 0, -(x^2 + y^2)/2)" /> とすると</p>
                <BlockMath math="\mathrm{rot}\,\mathbf{A} = \left(\frac{\partial A_3}{\partial y}, -\frac{\partial A_3}{\partial x}, 0\right) = (-y, x, 0)" />
                <p className="mt-2">なので、<InlineMath math="\mathbf{A}" /> は <InlineMath math="\mathbf{F}" /> のベクトルポテンシャルである。</p>

            </ContentBox>

            <p>
                Theorem 1.4-1 (2) より、ベクトルポテンシャルをもつ <InlineMath math="C^1" /> 級の場は（<InlineMath math="\mathbf{A}" /> が <InlineMath math="C^2" /> 級なら）湧き出しなし場です。星形領域では逆も成り立ちます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (ベクトルポテンシャルの存在)">
                <p><InlineMath math="U \subset \mathbb{R}^3" /> を原点に関して星形な開集合とし、<InlineMath math="\mathbf{F}" /> を <InlineMath math="U" /> 上の <InlineMath math="C^1" /> 級ベクトル場で <InlineMath math="\mathrm{div}\,\mathbf{F} = 0" /> をみたすものとする。このとき</p>
                <BlockMath math="\mathbf{A}(\mathbf{x}) = \int_0^1 t\,\mathbf{F}(t\mathbf{x}) \times \mathbf{x}\,dt" />
                <p className="mt-2">は <InlineMath math="U" /> 上の <InlineMath math="C^1" /> 級ベクトル場で、<InlineMath math="\mathrm{rot}\,\mathbf{A} = \mathbf{F}" /> をみたす。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>被積分関数とその <InlineMath math="\mathbf{x}" /> による偏導関数は <InlineMath math="[0, 1] \times U" /> 上で連続なので、積分記号下の微分により <InlineMath math="\mathbf{A}" /> は <InlineMath math="C^1" /> 級であり、<InlineMath math="\displaystyle \mathrm{rot}\,\mathbf{A} = \int_0^1 \mathrm{rot}_{\mathbf{x}}(t\,\mathbf{F}(t\mathbf{x}) \times \mathbf{x})\,dt" /> である。<InlineMath math="t" /> を固定し、<InlineMath math="\mathbf{G}(\mathbf{x}) = t\,\mathbf{F}(t\mathbf{x})" />、<InlineMath math="\mathbf{H}(\mathbf{x}) = \mathbf{x}" /> として Proposition 1.4-4 (2) を適用すると</p>
                <BlockMath math="\begin{aligned} \mathrm{rot}(\mathbf{G} \times \mathbf{H}) &= \mathbf{G}\,\mathrm{div}\,\mathbf{H} - \mathbf{H}\,\mathrm{div}\,\mathbf{G} + (\mathbf{H} \cdot \nabla)\mathbf{G} \\ &\quad - (\mathbf{G} \cdot \nabla)\mathbf{H} \end{aligned}" />
                <p className="mt-2">である。各項を計算する。<InlineMath math="\mathrm{div}\,\mathbf{H} = 3" /> である。連鎖律より <InlineMath math="\mathrm{div}\,\mathbf{G} = t^2(\mathrm{div}\,\mathbf{F})(t\mathbf{x}) = 0" /> である。<InlineMath math="\displaystyle (\mathbf{H} \cdot \nabla)\mathbf{G} = t^2\sum_j x_j\,(\partial\mathbf{F}/\partial x_j)(t\mathbf{x})" /> である。<InlineMath math="(\mathbf{G} \cdot \nabla)\mathbf{x} = \mathbf{G}" /> である。よって</p>
                <BlockMath math="\begin{aligned} \mathrm{rot}(\mathbf{G} \times \mathbf{H}) &= 2t\,\mathbf{F}(t\mathbf{x}) + t^2\sum_{j=1}^3 x_j\,\frac{\partial\mathbf{F}}{\partial x_j}(t\mathbf{x}) \\ &= \frac{d}{dt}\Big(t^2\,\mathbf{F}(t\mathbf{x})\Big) \end{aligned}" />
                <p className="mt-2">である。右辺の等号は積の微分と連鎖律による。<InlineMath math="t" /> について <InlineMath math="0" /> から <InlineMath math="1" /> まで積分すると <InlineMath math="\mathrm{rot}\,\mathbf{A} = \mathbf{F}(\mathbf{x})" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                これは Theorem 3.4-3（ポアンカレの補題）と同じ構造の証明です。一様な場に適用してみます。
            </p>

            <ContentBox type="example" title="Example 7.4-2 (一様な場のベクトルポテンシャル)">
                <p><InlineMath math="\mathbf{F} = (0, 0, 1)" /> は <InlineMath math="\mathbb{R}^3" /> 上で発散が <InlineMath math="0" /> である。<InlineMath math="\mathbf{F}(t\mathbf{x}) \times \mathbf{x} = (0, 0, 1) \times (x, y, z) = (-y, x, 0)" /> であり、<InlineMath math="\displaystyle \int_0^1 t\,dt = 1/2" /> なので</p>
                <BlockMath math="\mathbf{A} = \frac{1}{2}(-y, x, 0)" />
                <p className="mt-2">である。Example 1.3-1 (2) より <InlineMath math="\mathrm{rot}\,\mathbf{A} = (1/2)(0, 0, 2) = (0, 0, 1)" /> となり、確かに <InlineMath math="\mathbf{F}" /> に一致する。</p>

            </ContentBox>

            <p>
                Example 7.4-1 と Example 7.4-2 からわかるように、ベクトルポテンシャルは一つに決まりません。
            </p>

            <ContentBox type="remark" title="ゲージの自由度">
                <p><InlineMath math="\mathbf{A}" /> が <InlineMath math="\mathbf{F}" /> のベクトルポテンシャルならば、任意の <InlineMath math="C^2" /> 級関数 <InlineMath math="\chi" /> について、Theorem 1.4-1 より <InlineMath math="\mathrm{rot}(\mathbf{A} + \nabla\chi) = \mathrm{rot}\,\mathbf{A} = \mathbf{F}" /> です。つまりベクトルポテンシャルには、勾配場を加える自由度があります。これをゲージの自由度といい、<InlineMath math="\mathbf{A}' = \mathbf{A} + \nabla\chi" /> への取り替えをゲージ変換といいます。電磁気学では、<InlineMath math="\mathrm{div}\,\mathbf{A} = 0" /> などの条件（ゲージ条件）を課して <InlineMath math="\mathbf{A}" /> を選ぶことがよくあります。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ベクトルポテンシャルを選び直せる自由は、計算を簡単にする条件を付け加えるときに利用されます。どのように選んでも、回転をとれば同じ場が得られます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ヘルムホルツの分解</h2>

            <p>
                ベクトル場から、まず湧き出しを担う勾配の部分を取り除くと、残りは湧き出しなし場になります。これにベクトルポテンシャルの存在定理を適用します。
            </p>

            <ContentBox type="theorem" title="Theorem 7.4-2 (ヘルムホルツの分解定理)">
                <p><InlineMath math="U \subset \mathbb{R}^3" /> を原点に関して星形な開集合、<InlineMath math="\mathbf{F}" /> を <InlineMath math="U" /> 上の <InlineMath math="C^1" /> 級ベクトル場とし、ポアソン方程式</p>
                <BlockMath math="\Delta\phi = \mathrm{div}\,\mathbf{F}" />
                <p className="mt-2">が <InlineMath math="U" /> 上で <InlineMath math="C^2" /> 級の解 <InlineMath math="\phi" /> をもつとする。このとき <InlineMath math="U" /> 上の <InlineMath math="C^1" /> 級ベクトル場 <InlineMath math="\mathbf{A}" /> が存在して</p>
                <BlockMath math="\mathbf{F} = \nabla\phi + \mathrm{rot}\,\mathbf{A}" />
                <p className="mt-2">と表される。ここで <InlineMath math="\nabla\phi" /> は渦なし場、<InlineMath math="\mathrm{rot}\,\mathbf{A}" /> は湧き出しなし場である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbf{G} = \mathbf{F} - \nabla\phi" /> とおくと、<InlineMath math="\phi" /> は <InlineMath math="C^2" /> 級なので <InlineMath math="\mathbf{G}" /> は <InlineMath math="C^1" /> 級であり、<InlineMath math="\mathrm{div}\,\mathbf{G} = \mathrm{div}\,\mathbf{F} - \Delta\phi = 0" /> である。Theorem 7.4-1 より、<InlineMath math="C^1" /> 級ベクトル場 <InlineMath math="\mathbf{A}" /> で <InlineMath math="\mathrm{rot}\,\mathbf{A} = \mathbf{G}" /> をみたすものが存在する。よって <InlineMath math="\mathbf{F} = \nabla\phi + \mathrm{rot}\,\mathbf{A}" /> である。<InlineMath math="\nabla\phi" /> は Theorem 1.4-1 (1) より渦なし場であり、<InlineMath math="\mathrm{rot}\,\mathbf{A} = \mathbf{G}" /> は発散が <InlineMath math="0" /> なので湧き出しなし場である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この定理では、ポアソン方程式の解の存在を仮定しています。具体的な場では、解を見つけるのは難しくないことが多いです。
            </p>

            <ContentBox type="example" title="Example 7.4-3 (分解の計算)">
                <p><InlineMath math="\mathbf{F} = (2x - y, x, 0)" /> を分解する。<InlineMath math="\mathrm{div}\,\mathbf{F} = 2" /> なので、<InlineMath math="\Delta\phi = 2" /> の解として <InlineMath math="\phi = x^2" /> がとれる。<InlineMath math="\nabla\phi = (2x, 0, 0)" /> であり、残りは <InlineMath math="\mathbf{F} - \nabla\phi = (-y, x, 0)" /> である。Example 7.4-1 (2) より、これは <InlineMath math="\mathrm{rot}(0, 0, -(x^2 + y^2)/2)" /> に等しい。よって</p>
                <BlockMath math="\mathbf{F} = \nabla(x^2) + \mathrm{rot}\left(0, 0, -\frac{x^2 + y^2}{2}\right)" />
                <p className="mt-2">と分解される。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 7.4-4 (分解が一意でない例)">
                <p><InlineMath math="\mathbf{F} = (2x, -2y, 0) = \nabla(x^2 - y^2)" /> は、回転が <InlineMath math="\mathbf{0}" /> で、<InlineMath math="\mathrm{div}\,\mathbf{F} = 2 - 2 = 0" /> でもある。したがって <InlineMath math="\mathrm{div}\,\mathbf{F} = 0" /> に対するポアソン方程式の解として <InlineMath math="\phi = 0" /> も <InlineMath math="\phi = x^2 - y^2" /> もとれ、</p>
                <BlockMath math="\mathbf{F} = \nabla(x^2 - y^2) + \mathbf{0}, \qquad \mathbf{F} = \nabla 0 + \mathrm{rot}\,\mathbf{A}" />
                <p className="mt-2">の2通りの分解がある。後者の <InlineMath math="\mathbf{A}" /> は Theorem 7.4-1 の公式から <InlineMath math="\displaystyle \mathbf{A} = \int_0^1 t^2\,dt\,(2x, -2y, 0) \times (x, y, z) = (1/3)(-2yz, -2xz, 4xy)" /> と求まり、実際に <InlineMath math="\mathrm{rot}\,\mathbf{A} = (2x, -2y, 0)" /> である。調和関数の勾配は渦なしかつ湧き出しなしなので、どちらの成分にも含めることができる。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 7.4-5 (電磁気学のベクトルポテンシャル)">
                <p>Example 7.3-3 の一様な磁場 <InlineMath math="\mathbf{B} = B_0\sin\omega t\,\mathbf{e}_3" /> は、Example 7.4-2 より各時刻でベクトルポテンシャル <InlineMath math="\mathbf{A} = (B_0\sin\omega t/2)(-y, x, 0)" /> をもつ。<InlineMath math="\mathbf{E} = -\partial\mathbf{A}/\partial t = -(B_0\omega\cos\omega t/2)(-y, x, 0)" /> とおくと</p>
                <BlockMath math="\begin{aligned} \mathrm{rot}\,\mathbf{E} &= -\frac{B_0\omega\cos\omega t}{2}(0, 0, 2) \\ &= -B_0\omega\cos\omega t\,\mathbf{e}_3 = -\frac{\partial\mathbf{B}}{\partial t} \end{aligned}" />
                <p className="mt-2">であり、ファラデーの法則がみたされる。これは Example 7.3-3 で用いた電場である。一般に <InlineMath math="\mathbf{B} = \mathrm{rot}\,\mathbf{A}" /> のとき、<InlineMath math="\mathbf{E} = -\nabla\phi - \partial\mathbf{A}/\partial t" /> の形の電場はファラデーの法則を自動的にみたす。</p>

            </ContentBox>

            <p>
                最後に、分解の一意性とその先の理論について述べます。
            </p>

            <ContentBox type="remark" title="分解の一意性と一般化">
                <p>Example 7.4-4 のように、ヘルムホルツの分解は一般には一意ではありません。<InlineMath math="\mathbb{R}^3" /> 全体で考え、場が無限遠で十分速く <InlineMath math="0" /> に減衰することを要求すると、調和関数の勾配のような成分が排除され、分解は一意になります。このときポアソン方程式の解は <InlineMath math="\phi(\mathbf{x}) = -(1/(4\pi))\iiint \mathrm{div}\,\mathbf{F}(\mathbf{y})/|\mathbf{x} - \mathbf{y}|\,d\mathbf{y}" /> という積分で与えられ、§6.4 の逆二乗則の場と結びつきます。この分解は、関数解析ではヒルベルト空間の直交分解として、多様体論では微分形式のホッジ分解として一般化されます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節では「ヘルムホルツの分解定理」を学びました。大切な点を次に整理します。
            </p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>回転が <InlineMath math="\mathbf{0}" /> の場を渦なし場、発散が <InlineMath math="0" /> の場を湧き出しなし場といい、<InlineMath math="\mathrm{rot}\,\mathbf{A} = \mathbf{F}" /> となる <InlineMath math="\mathbf{A}" /> をベクトルポテンシャルという。</li>
                    <li>星形領域上の湧き出しなし場は、<InlineMath math="\displaystyle \mathbf{A} = \int_0^1 t\,\mathbf{F}(t\mathbf{x}) \times \mathbf{x}\,dt" /> をベクトルポテンシャルにもつ。ベクトルポテンシャルには勾配場を加える自由度がある。</li>
                    <li>ポアソン方程式 <InlineMath math="\Delta\phi = \mathrm{div}\,\mathbf{F}" /> が解ければ、<InlineMath math="\mathbf{F} = \nabla\phi + \mathrm{rot}\,\mathbf{A}" /> と渦なし成分と湧き出しなし成分に分解できる（ヘルムホルツの分解定理）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
