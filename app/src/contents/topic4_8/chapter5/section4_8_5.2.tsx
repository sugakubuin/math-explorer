import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_2_1, Fig5_2_2 } from '../figures/Figures';

export default function CodimensionOneEquilibriumBifurcations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">固有値 <InlineMath math="0" /> をもつ平衡点では、中心多様体は1次元で、縮約方程式は1変数の方程式 <InlineMath math="\dot x = f(x,\mu)" /> になります。本節では、この1次元の方程式で起こる3つの分岐、サドル・ノード分岐、横断分岐（トランスクリティカル分岐）、熊手分岐（ピッチフォーク分岐）を、非退化条件のもとで証明し、2次元の例への応用を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">サドル・ノード分岐</h2>
            <p className="leading-relaxed">平衡点の個数とその安定性を、パラメータの関数として描いた図を、分岐図といいます。</p>

            <ContentBox type="definition" title="Definition 5.2-1 (分岐図)">
                <p>系 <InlineMath math="\dot x = f(x,\mu)" /> の平衡点の集合 <InlineMath math="\{(x,\mu) : f(x,\mu) = 0\}" /> を、<InlineMath math="(\mu,x)" /> 平面に、安定な部分を実線、不安定な部分を破線で描いたものを<b>分岐図（bifurcation diagram）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (サドル・ノード分岐の分岐図)">
                <p><InlineMath math="\dot x = \mu-x^2" /> の平衡点の集合は放物線 <InlineMath math="\mu = x^2" /> で、<InlineMath math="f_x = -2x" /> より、<InlineMath math="x>0" /> の枝が安定（実線）、<InlineMath math="x<0" /> の枝が不安定（破線）である。<InlineMath math="\mu<0" /> では枝がなく、<InlineMath math="\mu>0" /> で2つの枝が現れ、<InlineMath math="\mu = 0" /> が分岐点である。</p>
            </ContentBox>

            <Figure label="Figure 5.2-1" caption={<>サドル・ノード分岐の分岐図。</>}>
                <Fig5_2_1 />
            </Figure>

            <p className="leading-relaxed">一般の1次元の系で、サドル・ノード分岐が起こる条件を述べます。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (サドル・ノード分岐)">
                <p><InlineMath math="f(x,\mu)" /> が <InlineMath math="C^2" /> 級で、次を満たすとする。</p>
                <BlockMath math="\begin{aligned}f(0,0) = 0,\quad f_x(0,0) &= 0\\a = f_{xx}(0,0)\ne0,\quad b &= f_\mu(0,0)\ne0\end{aligned}" />
                <p>このとき、原点の近傍で、<InlineMath math="ab\mu<0" /> ならば平衡点はちょうど2つあり、一方は安定、他方は不安定で、<InlineMath math="ab\mu>0" /> ならば平衡点はない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f_\mu(0,0)\ne0" /> なので、陰関数定理により、原点の近傍で <InlineMath math="f(x,\mu) = 0" /> は <InlineMath math="\mu = g(x)" /> と解ける（<InlineMath math="g(0) = 0" />）。<InlineMath math="f(x,g(x)) = 0" /> を微分すると <InlineMath math="f_x+f_\mu g' = 0" /> で、<InlineMath math="x = 0" /> で <InlineMath math="g'(0) = 0" /> である。もう一度微分して <InlineMath math="x = 0" /> を代入すると、<InlineMath math="f_{xx}+f_\mu g'' = 0" />（<InlineMath math="g' = 0" /> による）より、<InlineMath math="g''(0) = -a/b\ne0" /> である。したがって <InlineMath math="g(x) = -\dfrac{a}{2b}x^2+o(x^2)" /> で、<InlineMath math="\mu" /> が <InlineMath math="g" /> の値域（<InlineMath math="-a/b" /> の符号の側）にあるとき平衡点はちょうど2つ、反対側ではなしである。</p>
                <p>2つの平衡点 <InlineMath math="x_1<0<x_2" /> での安定性は、<InlineMath math="f_x(x,g(x)) = -f_\mu g'(x) = -b(g''(0)x+o(x)) = a\,x+o(x)" /> による。符号は <InlineMath math="x" /> の符号と <InlineMath math="a" /> の符号で決まり、2つの平衡点で逆である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">横断分岐と熊手分岐</h2>
            <p className="leading-relaxed">すべての <InlineMath math="\mu" /> で <InlineMath math="x = 0" /> が平衡点であるとき、分岐の様子は変わります。まず、2つの平衡点の安定性が入れ替わる、横断分岐を調べます。</p>

            <ContentBox type="theorem" title="Theorem 5.2-2 (横断分岐)">
                <p><InlineMath math="f(x,\mu)" /> が <InlineMath math="C^3" /> 級で、すべての <InlineMath math="\mu" /> に対し <InlineMath math="f(0,\mu) = 0" /> とする。さらに <InlineMath math="f_x(0,0) = 0,\ a = f_{xx}(0,0)\ne0,\ c = f_{x\mu}(0,0)\ne0" /> とする。このとき、原点の近傍で、平衡点 <InlineMath math="x = 0" /> のほかに、もう1つの平衡点 <InlineMath math="x^*(\mu)" /> が存在し、次が成り立つ。</p>
                <BlockMath math="x^*(\mu) = -\frac{2c}{a}\mu+o(\mu)" />
                <p><InlineMath math="x = 0" /> と <InlineMath math="x^*(\mu)" /> の安定性は、<InlineMath math="\mu = 0" /> の前後で入れ替わる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(0,\mu) = 0" /> より、<InlineMath math="f(x,\mu) = xF(x,\mu)" /> と書ける（<InlineMath math="\displaystyle F = \int_0^1f_x(sx,\mu)\,ds" />）。<InlineMath math="F(0,0) = f_x(0,0) = 0" />、<InlineMath math="F_x(0,0) = f_{xx}(0,0)/2 = a/2\ne0" />、<InlineMath math="F_\mu(0,0) = f_{x\mu}(0,0) = c\ne0" /> である。陰関数定理で <InlineMath math="F(x,\mu) = 0" /> を <InlineMath math="x = x^*(\mu)" /> について解くと、<InlineMath math="x^*{}'(0) = -F_\mu/F_x = -2c/a" /> である。</p>
                <p>安定性は、<InlineMath math="f_x = F+xF_x" /> による。<InlineMath math="x = 0" /> では <InlineMath math="f_x(0,\mu) = F(0,\mu) = c\mu+o(\mu)" /> である。<InlineMath math="x = x^*(\mu)" /> では <InlineMath math="F = 0" /> なので、<InlineMath math="f_x(x^*,\mu) = x^*F_x = \bigl(-\tfrac{2c}{a}\mu\bigr)\tfrac a2+o(\mu) = -c\mu+o(\mu)" /> である。2つの平衡点で符号は逆で、<InlineMath math="\mu" /> が <InlineMath math="0" /> を通過するとき、どちらも符号が反転するので、安定性が入れ替わる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次に、対称性のある系の分岐です。</p>

            <ContentBox type="theorem" title="Theorem 5.2-3 (熊手分岐)">
                <p><InlineMath math="f(x,\mu)" /> が <InlineMath math="C^3" /> 級で、<InlineMath math="x" /> について奇関数（<InlineMath math="f(-x,\mu) = -f(x,\mu)" />）であり、<InlineMath math="f_x(0,0) = 0,\ c = f_{x\mu}(0,0)\ne0,\ d = f_{xxx}(0,0)\ne0" /> とする。このとき、<InlineMath math="x = 0" /> は常に平衡点で、<InlineMath math="c\mu" /> の符号が <InlineMath math="d" /> の符号と<b>逆</b>のとき、<InlineMath math="x = 0" /> のほかに、対称な2つの平衡点 <InlineMath math="\pm x^*(\mu)" /> が現れる。このとき <InlineMath math="x^*(\mu)^2 = -6c\mu/d+o(\mu)" /> である。<InlineMath math="c\mu" /> の符号が <InlineMath math="d" /> と同じとき、<InlineMath math="x = 0" /> 以外の平衡点はない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>奇関数なので、<InlineMath math="f(x,\mu) = xH(x^2,\mu)" /> と書ける。<InlineMath math="H(0,0) = f_x(0,0) = 0" />、<InlineMath math="H_\mu(0,0) = f_{x\mu}(0,0) = c" />、<InlineMath math="H_s(0,0) = f_{xxx}(0,0)/6 = d/6" /> である（<InlineMath math="s = x^2" />）。<InlineMath math="x\ne0" /> の平衡点は <InlineMath math="H(s,\mu) = 0" /> の解 <InlineMath math="s>0" /> に対応する。陰関数定理で <InlineMath math="\mu = m(s)" /> と解けて、<InlineMath math="m(s) = -\dfrac{d}{6c}s+o(s)" /> である。したがって <InlineMath math="s = x^2>0" /> の解が存在するのは、<InlineMath math="\mu" /> が <InlineMath math="-d/(6c)" /> と同じ符号をもつとき、すなわち <InlineMath math="c\mu" /> が <InlineMath math="-d" /> と同符号のときである。このとき <InlineMath math="s = -6c\mu/d+o(\mu)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">熊手分岐には、新しい枝が安定になる場合と、不安定になる場合があります。</p>

            <ContentBox type="example" title="Example 5.2-2 (超臨界・劣臨界の熊手分岐)">
                <p><InlineMath math="\dot x = \mu x-x^3" /> では、<InlineMath math="c = 1,\ d = -6" /> で、<InlineMath math="\mu>0" /> に <InlineMath math="x = \pm\sqrt\mu" /> が現れる。<InlineMath math="f_x = \mu-3x^2 = -2\mu<0" /> なので新しい枝は安定である（<b>超臨界</b>）。一方 <InlineMath math="\dot x = \mu x+x^3" /> では、<InlineMath math="d = 6" /> で、<InlineMath math="\mu<0" /> に <InlineMath math="x = \pm\sqrt{-\mu}" /> が現れる。<InlineMath math="f_x = \mu+3x^2 = -2\mu>0" /> なので新しい枝は不安定である（<b>劣臨界</b>）。</p>
            </ContentBox>

            <Figure label="Figure 5.2-2" caption={<>超臨界・劣臨界の熊手分岐。</>}>
                <Fig5_2_2 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">2次元の系への応用</h2>
            <p className="leading-relaxed">より高次元の系では、中心多様体への縮約（Theorem 4.2-1）を使って、1次元の分岐に帰着できます。</p>

            <ContentBox type="example" title="Example 5.2-3 (減衰のあるダフィング系)">
                <p><InlineMath math="\dot x = y,\ \dot y = \mu x-x^3-cy" />（<InlineMath math="c>0" />）の原点でのヤコビ行列は <InlineMath math="\begin{pmatrix}0&1\\\mu&-c\end{pmatrix}" /> で、固有値は <InlineMath math="\lambda^2+c\lambda-\mu = 0" /> の根である。<InlineMath math="\mu = 0" /> で固有値 <InlineMath math="0,-c" /> となり、<InlineMath math="\mu" /> を変数に加えた拡大系で、中心多様体は <InlineMath math="y = h(x,\mu)" /> と書ける。不変性方程式 <InlineMath math="h\,h_x = \mu x-x^3-ch" /> で、左辺は右辺の各項より高次なので、最低次の項から <InlineMath math="h = (\mu x-x^3)/c+\cdots" /> を得る。縮約方程式は次のとおりである。</p>
                <BlockMath math="\dot x = \frac{1}{c}\bigl(\mu x-x^3\bigr)+\cdots" />
                <p>これは超臨界の熊手分岐の標準形に一致する。したがって、<InlineMath math="\mu>0" /> で、原点が不安定化し、安定な平衡点 <InlineMath math="(\pm\sqrt\mu,0)" /> が現れる。</p>
            </ContentBox>
            <p className="leading-relaxed">3つの分岐の特徴を、対称性の観点から整理します。</p>

            <ContentBox type="remark" title="分岐の型と対称性・構造的な制約">
                <p>サドル・ノード分岐は、パラメータ族に特別な構造がなくても、一般的に現れる分岐です。横断分岐は、平衡点 <InlineMath math="x = 0" /> が、パラメータによらず存在する構造（たとえば、個体数が <InlineMath math="0" /> という自明な解）があるときに、一般に現れます。熊手分岐は、系が <InlineMath math="x\mapsto-x" /> の対称性をもつときに一般的に現れ、分岐した2つの枝は、対称性で互いに移り合う解です。このように、分岐の型は、系の構造的な制約で決まります。制約があると、同じ固有値の条件でも、一般的なサドル・ノード分岐とは異なる分岐が現れます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>サドル・ノード分岐は、<InlineMath math="f_{xx}\ne0" /> と <InlineMath math="f_\mu\ne0" /> のもとで、平衡点が対生成・対消滅する分岐である（Theorem 5.2-1）。</li>
                    <li>横断分岐は、自明な平衡点を保つ系で、2つの平衡点の安定性が入れ替わる（Theorem 5.2-2）。</li>
                    <li>熊手分岐は、対称な系で、対称な2つの平衡点が現れる。超臨界と劣臨界の2種類がある（Theorem 5.2-3、Example 5.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
