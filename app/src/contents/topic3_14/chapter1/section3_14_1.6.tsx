import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_6_1 } from '../figures/Figures';

export default function GlobalPlaneCurves() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">曲率や捩率は、1点の近くの形を表す量でした。曲線が閉じているという大域的な条件があると、曲率全体に強い制約が生じます。本節では、回転指数、フェンヒェルの定理、四頂点定理を学びます。以下、閉曲線は弧長 <InlineMath math="s" /> でパラメータ付けされ、周期 <InlineMath math="L" /> をもつ正則な曲線とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">回転指数</h2>
            <p className="leading-relaxed">平面曲線では、曲率に符号を付けることができます。</p>

            <ContentBox type="definition" title="Definition 1.6-1 (符号付き曲率と回転指数)">
                <p>平面曲線 <InlineMath math="\alpha" /> の単位接ベクトルを <InlineMath math="T(s) = (\cos \theta(s), \sin \theta(s))" /> と、連続な角度 <InlineMath math="\theta" /> で表す。<InlineMath math="\kappa_s = \theta'" /> を<b>符号付き曲率（signed curvature）</b>といい、閉曲線に対する次の整数を<b>回転指数（回転数、rotation index）</b>という。</p>
                <BlockMath math="I = \frac{1}{2\pi} \int_0^L \kappa_s(s)\, ds = \frac{\theta(L) - \theta(0)}{2\pi}" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.6-1 (円と8の字)">
                <p>半径 <InlineMath math="r" /> の円を反時計回りに回ると <InlineMath math="\kappa_s = 1/r" />、<InlineMath math="L = 2\pi r" /> なので <InlineMath math="I = 1" /> である。8の字形の曲線では、2つの輪で回る向きが逆になり、<InlineMath math="I = 0" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">8の字は自分自身と交わります。交わらない閉曲線では、回転指数は決まった値しかとれません。</p>

            <ContentBox type="theorem" title="Theorem 1.6-1 (回転指数定理)">
                <p>単純閉曲線の回転指数は <InlineMath math="\pm 1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>曲線上で <InlineMath math="y" /> 座標が最小の点を <InlineMath math="s = 0" /> とする。そこでは <InlineMath math="T = (\pm 1, 0)" /> で、<InlineMath math="T = (1, 0)" /> の場合を示す（逆向きは符号が変わる）。三角形 <InlineMath math="\Delta = \{ 0 \leq s \leq t \leq L \}" /> 上で、単位ベクトルに値をとる写像 <InlineMath math="\psi" /> を定める。<InlineMath math="s < t" /> では <InlineMath math="\alpha(s)" /> から <InlineMath math="\alpha(t)" /> へ向かう単位ベクトル、<InlineMath math="s = t" /> では <InlineMath math="T(s)" />、<InlineMath math="(0, L)" /> では <InlineMath math="-T(0)" /> とする。曲線が単純なので <InlineMath math="\psi" /> は連続である。</p>
                <p><InlineMath math="\Delta" /> は単連結なので、<InlineMath math="\psi" /> の角度は連続にとれる。対角線 <InlineMath math="(0,0) \to (L,L)" /> に沿う角度の変化は <InlineMath math="2\pi I" /> で、これは辺 <InlineMath math="(0,0) \to (0,L) \to (L,L)" /> に沿う変化に等しい。前半の辺では、最下点から曲線上の点を見る向きなので、<InlineMath math="\psi" /> は上半平面を <InlineMath math="(1,0)" /> から <InlineMath math="(-1,0)" /> へ動き、変化は <InlineMath math="\pi" /> である。後半の辺では下半平面を <InlineMath math="(-1,0)" /> から <InlineMath math="(1,0)" /> へ動き、変化は <InlineMath math="\pi" /> である。よって <InlineMath math="2\pi I = 2\pi" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">空間曲線では符号を付けられませんが、全曲率の下からの評価が成り立ちます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フェンヒェルの定理</h2>
            <p className="leading-relaxed">曲線が閉じるためには、少なくとも1周分は曲がらなければなりません。</p>

            <ContentBox type="theorem" title="Theorem 1.6-2 (フェンヒェルの定理)">
                <p>空間の正則な閉曲線の曲率 <InlineMath math="\kappa" /> について、次が成り立つ。</p>
                <BlockMath math="\int_0^L \kappa(s)\, ds \geq 2\pi" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>単位接ベクトル <InlineMath math="T(s)" /> は単位球面上の閉曲線で、その長さは <InlineMath math="\int |T'| ds = \int \kappa\, ds" /> である。また <InlineMath math="\displaystyle \int_0^L T\, ds = \alpha(L) - \alpha(0) = 0" /> なので、<InlineMath math="T" /> はどの開半球にも含まれない。含まれれば、ある単位ベクトル <InlineMath math="v" /> で <InlineMath math="\langle T, v \rangle > 0" /> となり、積分が正になる。</p>
                <p>そこで、長さ <InlineMath math="\ell < 2\pi" /> の球面閉曲線はある開半球に含まれることを示す。曲線を長さの等しい2つの弧に分ける点を <InlineMath math="p, q" /> とする。球面距離は <InlineMath math="d(p, q) \leq \ell/2 < \pi" /> なので、短い方の大円弧の中点 <InlineMath math="c" /> が定まる。曲線上の点 <InlineMath math="x" /> は <InlineMath math="d(x,p) + d(x,q) \leq \ell/2 < \pi" /> を満たす。<InlineMath math="d(x, c) = \pi/2" /> とすると、<InlineMath math="c" /> を軸とする半回転は <InlineMath math="p" /> と <InlineMath math="q" /> を入れ替え、<InlineMath math="x" /> を <InlineMath math="-x" /> に移す。よって <InlineMath math="d(x,p) + d(x,q) = d(x,p) + d(-x,p) = \pi" /> となり矛盾する。したがって、<InlineMath math="p" /> から連続にたどると <InlineMath math="d(x, c) < \pi/2" /> のままである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">平面の単純閉曲線で等号が成り立つのは、凸曲線の場合です。</p>

            <ContentBox type="example" title="Example 1.6-2 (楕円の全曲率)">
                <p>楕円を反時計回りに回ると <InlineMath math="\kappa_s > 0" /> なので、全曲率は <InlineMath math="\int \kappa_s\, ds = 2\pi I = 2\pi" /> である。曲率を直接積分しなくても値がわかる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">四頂点定理</h2>
            <p className="leading-relaxed">曲率が極値をとる点にも、大域的な制約があります。</p>

            <ContentBox type="definition" title="Definition 1.6-2 (頂点と卵形線)">
                <p>平面曲線で <InlineMath math="\kappa_s'(s) = 0" /> となる点を<b>頂点（vertex）</b>という。<InlineMath math="\kappa_s > 0" /> である単純閉曲線を<b>卵形線（oval）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.6-3 (楕円の頂点)">
                <p>楕円 <InlineMath math="x^2/a^2 + y^2/b^2 = 1" />（<InlineMath math="a > b" />）の曲率は、長軸の両端で最大、短軸の両端で最小になる。頂点はこの4点である。</p>
            </ContentBox>

            <Figure label="Figure 1.6-1" caption={<>楕円 <InlineMath math="x^2/9+y^2/4=1" />（<InlineMath math="a=3,\,b=2" /> の場合）の 4 つの頂点。</>}>
                <Fig1_6_1 />
            </Figure>
            <p className="leading-relaxed">楕円の頂点が4個であることは、偶然ではありません。</p>

            <ContentBox type="theorem" title="Theorem 1.6-3 (四頂点定理)">
                <p><InlineMath math="C^3" /> 級の卵形線は、少なくとも4個の頂点をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\kappa_s" /> が定数ならすべての点が頂点である。定数でなければ、<InlineMath math="\kappa_s'" /> は1周で偶数回（2回以上）符号を変える。2回だけと仮定し、符号が変わる点を <InlineMath math="p, q" /> とする。回転指数定理より <InlineMath math="\theta" /> は1周でちょうど <InlineMath math="2\pi" /> 増える単調関数なので、どの方向の高さ関数も極値を2回だけとる。よって直線 <InlineMath math="pq" />（式を <InlineMath math="a x + b y + c = 0" /> とする）は曲線と <InlineMath math="p, q" /> だけで交わり、2つの弧は直線の反対側にある。すると <InlineMath math="\kappa_s' (a x + b y + c)" /> は1周で符号を変えず、恒等的に <InlineMath math="0" /> でもない。</p>
                <p>一方、<InlineMath math="x'' = -\kappa_s y'" />、<InlineMath math="y'' = \kappa_s x'" /> なので、部分積分により次を得る。</p>
                <BlockMath math="\oint \kappa_s' (ax + by + c)\, ds = - \oint \kappa_s (a x' + b y')\, ds" />
                <p>右辺の被積分関数は <InlineMath math="a y'' - b x''" /> という全微分なので、積分は <InlineMath math="0" /> である。これは矛盾する。よって符号の変化は4回以上である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">最後に、これらの定理の周辺にある話題を紹介します。</p>

            <ContentBox type="remark" title="大域微分幾何">
                <p>局所的な量の積分が位相的な量を与えるという現象は、曲面のガウス＝ボンネの定理でも現れます（Chapter 7）。結び目になっている閉曲線では、全曲率は <InlineMath math="4\pi" /> より大きくなります（ファーリー＝ミルナーの定理）。四頂点定理は、卵形線でない単純閉曲線でも成り立ちます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>単純閉曲線の回転指数は <InlineMath math="\pm 1" /> である。</li>
                    <li>閉曲線の全曲率は <InlineMath math="2\pi" /> 以上である。</li>
                    <li>卵形線は、少なくとも4個の頂点をもつ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
