import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_6_1 } from '../figures/Figures';

export default function OrthogonalTrajectories() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">1階の微分方程式の解は、平面の中の曲線の集まりになります。本節では逆に、曲線の集まりから微分方程式を作ります。そして、そのすべての曲線と直角に交わる曲線の集まりを求めます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">曲線族の微分方程式</h2>
            <p className="leading-relaxed">パラメータを1つ含む方程式は、曲線を1本ずつではなく、まとめて表します。</p>

            <ContentBox type="definition" title="Definition 1.6-1 (1パラメータ曲線族)">
                <p>定数 <InlineMath math="c" /> を含む方程式 <InlineMath math="F(x, y) = c" /> や <InlineMath math="G(x, y, c) = 0" /> が、<InlineMath math="c" /> の値ごとに定める曲線の全体を<b>1パラメータ曲線族（one-parameter family of curves）</b>という。方程式を <InlineMath math="x" /> で微分し、<InlineMath math="c" /> を消去して得られる1階の微分方程式を、この<b>曲線族の微分方程式</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.6-1 (放物線の族)">
                <p><InlineMath math="y = c x^2" /> を考える。微分すると <InlineMath math="y' = 2cx" /> である。<InlineMath math="c = y/x^2" /> を代入して、次の微分方程式を得る（<InlineMath math="x \neq 0" />）。</p>
                <BlockMath math="y' = \frac{2y}{x}" />
            </ContentBox>
            <p className="leading-relaxed">得られた方程式には <InlineMath math="c" /> が現れません。各点 <InlineMath math="(x, y)" /> に、そこを通る曲線の接線の傾きを対応させる式になっています。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">直交曲線族の求め方</h2>
            <p className="leading-relaxed">傾き <InlineMath math="m_1, m_2" /> の2直線が直交する条件は <InlineMath math="m_1 m_2 = -1" /> です。これを各点で課します。</p>

            <ContentBox type="definition" title="Definition 1.6-2 (直交曲線族)">
                <p>2つの曲線族があり、一方の曲線と他方の曲線が交わる点では必ず接線が直交するとき、一方を他方の<b>直交曲線族（直交軌道、orthogonal trajectories）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.6-2 (原点を通る直線と同心円)">
                <p>直線の族 <InlineMath math="y = kx" /> の微分方程式は <InlineMath math="y' = y/x" /> である。直交する曲線は <InlineMath math="y' = -x/y" /> を満たす。変数分離して解くと <InlineMath math="x^2 + y^2 = C" /> となり、原点を中心とする円の族が得られる。</p>
            </ContentBox>
            <p className="leading-relaxed">一般の手順は、次の命題にまとめられます。</p>

            <ContentBox type="proposition" title="Proposition 1.6-1 (直交曲線族の微分方程式)">
                <p>曲線族の微分方程式が <InlineMath math="y' = f(x, y)" /> で、<InlineMath math="f(x, y) \neq 0" /> とする。このとき直交曲線族の解曲線は、次の方程式を満たす。</p>
                <BlockMath math="y' = - \frac{1}{f(x, y)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>点 <InlineMath math="(x, y)" /> を通る元の曲線の接線の傾きは <InlineMath math="f(x, y)" /> である。それと直交する直線の傾き <InlineMath math="m" /> は <InlineMath math="m f(x, y) = -1" /> を満たす。よって直交する曲線は、各点で傾き <InlineMath math="-1/f(x, y)" /> をもつ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="f = 0" /> となる点では、直交する曲線の接線は <InlineMath math="y" /> 軸に平行です。この場合は、<InlineMath math="x" /> を <InlineMath math="y" /> の関数とみて方程式を立てます。</p>

            <ContentBox type="example" title="Example 1.6-3 (放物線族の直交曲線族)">
                <p>Example 1.6-1 より、直交曲線族は <InlineMath math="y' = -x/(2y)" /> を満たす。変数分離すると <InlineMath math="2y\, dy = -x\, dx" /> であり、積分して次を得る。</p>
                <BlockMath math="\frac{x^2}{2} + y^2 = C" />
                <p>これは楕円の族である。</p>
            </ContentBox>

            <Figure label="Figure 1.6-1" caption={<>直交曲線族。<InlineMath math="y=cx^2" /> の族（青）と <InlineMath math="x^2+2y^2=k" /> の族（赤）は、交点で直交する。</>}>
                <Fig1_6_1 />
            </Figure>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="等高線と流線">
                <p>物理では、直交曲線族が自然に現れます。静電場の等電位線と電気力線、定常な熱伝導の等温線と熱の流れの線は、互いに直交します。2次元のこのような組は、正則関数の実部と虚部の等高線として得られます（複素解析）。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>曲線族の微分方程式は、定数を消去して作る。</li>
                    <li>直交曲線族は、<InlineMath math="y' = f" /> を <InlineMath math="y' = -1/f" /> に置き換えて解く。</li>
                    <li>等電位線と電気力線は、直交曲線族の例である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
