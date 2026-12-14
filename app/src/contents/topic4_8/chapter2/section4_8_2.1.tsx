import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_1_1, Fig2_1_3 } from '../figures/Figures';

export default function IntervalMapsAndLogisticMap() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">1次元の力学系のうち、区間から区間への写像の反復は、最も単純で、しかも驚くほど複雑な振る舞いを見せます。本節では、人口動態のモデルとして現れるロジスティック写像を例に、固定点の安定性の交代、周期倍分岐、そしてパラメータが最大のときのカオス的な振る舞いを調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ロジスティック写像と固定点</h2>
            <p className="leading-relaxed">個体数を最大値で正規化した量を <InlineMath math="x_n\in[0,1]" /> とし、増える割合が空いている資源の量 <InlineMath math="1-x_n" /> に比例するとしたモデルが、次の写像です。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (ロジスティック写像)">
                <p>パラメータ <InlineMath math="r\in(0,4]" /> に対し、次の写像を<b>ロジスティック写像（logistic map）</b>という。</p>
                <BlockMath math="f_r(x) = rx(1-x)" />
                <p><InlineMath math="x\in[0,1]" /> で <InlineMath math="f_r(x)\le r/4\le1" /> なので、<InlineMath math="f_r" /> は <InlineMath math="[0,1]" /> を <InlineMath math="[0,1]" /> に写す。最大値は <InlineMath math="x = 1/2" /> でとる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (ロジスティック写像の軌道)">
                <p><InlineMath math="r = 2" /> で <InlineMath math="x_0 = 0.1" /> とすると、<InlineMath math="x_1 = 0.18,\ x_2 = 0.2952,\ x_3\approx0.4161,\ x_4\approx0.4859" /> となり、<InlineMath math="1/2" /> に近づく。<InlineMath math="r = 4" /> で <InlineMath math="x_0 = 0.1" /> とすると、<InlineMath math="x_1 = 0.36,\ x_2 = 0.9216,\ x_3\approx0.2890,\ x_4\approx0.8219" /> と、周期的な規則性は見えない。</p>
            </ContentBox>

            <Figure label="Figure 2.1-1" caption={<>ロジスティック写像（<InlineMath math="r=4" />）の軌道。</>}>
                <Fig2_1_1 />
            </Figure>

            <p className="leading-relaxed">パラメータ <InlineMath math="r" /> を増やすと、固定点の安定性が入れ替わります。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (固定点の安定性)">
                <p><InlineMath math="f_r" /> の固定点は <InlineMath math="p_0 = 0" /> と、<InlineMath math="r>1" /> のとき <InlineMath math="p_r = 1-1/r" /> である。</p>
                <p>(1) <InlineMath math="0<r<1" /> のとき <InlineMath math="p_0" /> は吸引的で、<InlineMath math="r>1" /> のとき反発的である。</p>
                <p>(2) <InlineMath math="1<r<3" /> のとき <InlineMath math="p_r" /> は吸引的で、<InlineMath math="r>3" /> のとき反発的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="rx(1-x) = x" /> を解くと <InlineMath math="x = 0" /> または <InlineMath math="x = 1-1/r" /> である。<InlineMath math="f_r'(x) = r(1-2x)" /> なので、<InlineMath math="f_r'(0) = r" />、<InlineMath math="f_r'(p_r) = r(1-2+2/r) = 2-r" /> である。Proposition 1.2-3 により、<InlineMath math="|r|<1" /> なら <InlineMath math="p_0" /> は吸引的、<InlineMath math="|r|>1" /> なら反発的である。また、<InlineMath math="|2-r|<1" /> は <InlineMath math="1<r<3" /> と同値で、このとき <InlineMath math="p_r" /> は吸引的である。<InlineMath math="r>3" /> では <InlineMath math="|2-r|>1" /> なので反発的である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="r = 3" /> では <InlineMath math="f_r'(p_r) = -1" /> となり、判定法が使えません。ここで新しい現象が起こります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">周期倍分岐</h2>
            <p className="leading-relaxed"><InlineMath math="r" /> が <InlineMath math="3" /> を超えると、固定点の近くに、周期 <InlineMath math="2" /> の周期軌道が現れます。これを具体的に求めます。</p>

            <ContentBox type="proposition" title="Proposition 2.1-2 (周期2の軌道の出現)">
                <p><InlineMath math="r>3" /> のとき、<InlineMath math="f_r" /> は周期 <InlineMath math="2" /> の周期軌道 <InlineMath math="\{x_+,x_-\}" /> をもち、次が成り立つ。</p>
                <BlockMath math="x_\pm = \frac{r+1\pm\sqrt{(r+1)(r-3)}}{2r}" />
                <p>この軌道は、<InlineMath math="3<r<1+\sqrt6" /> のとき吸引的で、<InlineMath math="r>1+\sqrt6" /> のとき反発的である。<InlineMath math="r\le3" /> では周期 <InlineMath math="2" /> の周期点は存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f_r^2(x) - x" /> は4次式で、<InlineMath math="f_r" /> の固定点 <InlineMath math="0" />、<InlineMath math="p_r" /> を根にもつ。因数分解すると次のとおりである。</p>
                <BlockMath math="f_r^2(x)-x = -x(rx-r+1)\bigl(r^2x^2-r(r+1)x+(r+1)\bigr)" />
                <p>最小周期 <InlineMath math="2" /> の点は、右辺の2次式の根である。判別式は <InlineMath math="r^2(r+1)(r-3)" /> なので、実根をもつことは <InlineMath math="r\ge3" /> と同値で、<InlineMath math="r=3" /> では重根が <InlineMath math="p_3 = 2/3" /> に一致し、周期2の点は存在しない。<InlineMath math="r>3" /> では、解の公式より <InlineMath math="x_\pm" /> を得る。</p>
                <p>次に安定性を調べる。<InlineMath math="(f_r^2)'(x_+) = f_r'(x_+)f_r'(x_-) = r^2(1-2x_+)(1-2x_-)" /> である。根と係数の関係より <InlineMath math="x_++x_- = (r+1)/r" />、<InlineMath math="x_+x_- = (r+1)/r^2" /> なので、</p>
                <BlockMath math="(f_r^2)'(x_+) = r^2 - 2r(r+1) + 4(r+1) = -r^2+2r+4" />
                <p>となる。<InlineMath math="|-r^2+2r+4|<1" /> は、<InlineMath math="r>3" /> のもとで <InlineMath math="r<1+\sqrt6" /> と同値である。Proposition 1.2-3 を <InlineMath math="f_r^2" /> に適用して、結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この現象には名前があります。</p>

            <ContentBox type="definition" title="Definition 2.1-2 (周期倍分岐)">
                <p>パラメータを動かすとき、周期 <InlineMath math="n" /> の周期軌道の安定性が変わると同時に、その近傍に周期 <InlineMath math="2n" /> の周期軌道が生まれる現象を<b>周期倍分岐（period-doubling bifurcation）</b>という。そのとき、その周期軌道に沿った <InlineMath math="f^n" /> の微分係数は <InlineMath math="-1" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.1-2 (<InlineMath math="r = 3.2" /> の周期2の軌道)</span>}>
                <p><InlineMath math="r = 3.2" /> では、Proposition 2.1-2 より <InlineMath math="x_\pm = (4.2\pm\sqrt{4.2\cdot0.2})/6.4" /> で、<InlineMath math="x_+\approx0.7995" />、<InlineMath math="x_-\approx0.5130" /> である。実際 <InlineMath math="f_r(0.5130) = 3.2\cdot0.5130\cdot0.4870\approx0.7995" /> を確かめられる。微分係数は <InlineMath math="-3.2^2+6.4+4 = 0.16" /> で、この軌道は吸引的である。固定点 <InlineMath math="p_r = 0.6875" /> は <InlineMath math="f_r' = -1.2" /> で反発的となっている。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="r" /> をさらに増やすと、周期 <InlineMath math="2" /> の軌道もやがて不安定化して、周期 <InlineMath math="4" /> の軌道を生みます。この周期倍化は <InlineMath math="r = 3.5699\ldots" /> まで無限に続きます。その先の複雑な振る舞いを、最大のパラメータで見ます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="r = 4" /> のロジスティック写像とテント写像</h2>
            <p className="leading-relaxed"><InlineMath math="r = 4" /> では、<InlineMath math="f_4" /> は <InlineMath math="[0,1]" /> を2回覆い、完全に折りたたむ写像になります。この写像は、折れ線で書ける簡単な写像と位相共役です。</p>

            <ContentBox type="definition" title="Definition 2.1-3 (テント写像)">
                <p>次の写像 <InlineMath math="T : [0,1]\to[0,1]" /> を<b>テント写像（tent map）</b>という。</p>
                <BlockMath math="T(y) = \begin{cases} 2y & (0\le y\le 1/2), \\ 2-2y & (1/2\le y\le1) \end{cases}" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-3 (テント写像の軌道)">
                <p><InlineMath math="y_0 = 1/5" /> では <InlineMath math="T(1/5) = 2/5,\ T(2/5) = 4/5,\ T(4/5) = 2/5" /> となり、<InlineMath math="2/5 \leftrightarrow 4/5" /> の周期2の軌道に入る。<InlineMath math="y_0 = 1/7" /> では <InlineMath math="1/7\to2/7\to4/7\to6/7\to2/7" /> となり、<InlineMath math="1/7" /> は最終周期点で、周期軌道は <InlineMath math="\{2/7,4/7,6/7\}" /> である。</p>
            </ContentBox>

            <Figure label="Figure 2.1-2" caption={<>テント写像の軌道。</>}>
                <Fig2_1_3 />
            </Figure>

            <p className="leading-relaxed">ロジスティック写像 <InlineMath math="f_4" /> とテント写像は、三角関数で結びつきます。</p>

            <ContentBox type="proposition" title={<span>Proposition 2.1-3 (<InlineMath math="f_4" /> とテント写像の共役)</span>}>
                <p><InlineMath math="h(y) = \sin^2(\pi y/2)" /> は <InlineMath math="[0,1]" /> から <InlineMath math="[0,1]" /> への同相写像で、次を満たす。</p>
                <BlockMath math="h\circ T = f_4\circ h" />
                <p>特に <InlineMath math="f_4" /> とテント写像は位相共役である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h'(y) = (\pi/2)\sin(\pi y)>0" />（<InlineMath math="0<y<1" />）より <InlineMath math="h" /> は狭義単調増加で、<InlineMath math="h(0) = 0,\ h(1) = 1" /> なので同相写像である。<InlineMath math="f_4(h(y)) = 4\sin^2(\pi y/2)\cos^2(\pi y/2) = \sin^2(\pi y)" /> である。<InlineMath math="y\le1/2" /> のとき <InlineMath math="h(T(y)) = h(2y) = \sin^2(\pi y)" /> で、<InlineMath math="y\ge1/2" /> のとき <InlineMath math="h(T(y)) = \sin^2(\pi-\pi y) = \sin^2(\pi y)" /> である。両者は一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">共役により、<InlineMath math="f_4" /> の周期点の個数が、テント写像から計算できます。<InlineMath math="T^n" /> は <InlineMath math="[0,1]" /> を <InlineMath math="2^n" /> 回折り返す折れ線で、その傾きは <InlineMath math="\pm2^n" />、グラフは <InlineMath math="2^n" /> 個の山と谷をもつので、対角線と <InlineMath math="2^n" /> 回交わります。したがって、<InlineMath math="f_4^n" /> の固定点も <InlineMath math="2^n" /> 個です。</p>

            <ContentBox type="remark" title="ロジスティック写像のパラメータ族としての見方">
                <p>パラメータ <InlineMath math="r" /> を <InlineMath math="1" /> から <InlineMath math="4" /> まで動かすと、固定点の分岐、周期倍化の連鎖（<InlineMath math="r_\infty\approx3.5699" /> で累積）、その後のカオス的な領域と周期窓の混在、そして <InlineMath math="r = 4" /> での完全なカオスが現れます。周期倍化が起こるパラメータの間隔は、等比数列的に縮み、その比は <InlineMath math="4.6692\ldots" />（ファイゲンバウム定数）に収束します。この値は、頂点が2次の極大をもつ多くの1次元写像に共通で、普遍性の例として知られています。次の節で、周期点の順序構造から、どの周期が共存できるかを調べます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ロジスティック写像 <InlineMath math="f_r" /> の固定点 <InlineMath math="p_r" /> は <InlineMath math="1<r<3" /> で吸引的になる（Proposition 2.1-1）。</li>
                    <li><InlineMath math="r>3" /> で周期2の軌道が生まれ、<InlineMath math="3<r<1+\sqrt6" /> で吸引的である（Proposition 2.1-2、Definition 2.1-2）。</li>
                    <li><InlineMath math="f_4" /> はテント写像と位相共役で、<InlineMath math="f_4^n" /> は <InlineMath math="2^n" /> 個の固定点をもつ（Proposition 2.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
