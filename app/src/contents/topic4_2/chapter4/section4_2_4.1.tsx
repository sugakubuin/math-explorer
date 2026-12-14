import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_1_1 } from '../figures/Figures';

export default function ConformalMapBasics() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">この章の目標は、平面の領域を正則写像で標準的な形に写すことです。まず本節では、正則写像が角度を保つという幾何学的性質と、その逆、そして面積や調和関数への影響を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">正則関数の微分 <InlineMath math="f'(a)" /> は、1つの複素数です。これを掛けることは、すべての方向を同じだけ回転し、同じ倍率で伸ばすことを意味します。この事実が、角度の保存の源です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">角度の保存</h2>
            <p className="leading-relaxed">写像が点 <InlineMath math="a" /> で<b>等角（conformal）</b>であるとは、<InlineMath math="a" /> を通る2つの滑らかな曲線のなす向き付きの角が、像でも変わらないことでした。実は、この性質は正則性を特徴づけます。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (等角性と正則性)">
                <p>領域 <InlineMath math="D" /> 上の <InlineMath math="C^1" /> 級写像 <InlineMath math="f" /> のヤコビ行列式が <InlineMath math="0" /> にならないとする。<InlineMath math="f" /> が <InlineMath math="D" /> の各点で向き付きの角を保つことと、<InlineMath math="f" /> が正則で</p>
                <BlockMath math="f' \ne 0" />
                <p>であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>偏微分作用素 <InlineMath math="\partial = (\partial_x - i\partial_y)/2" />、<InlineMath math="\overline{\partial} = (\partial_x + i\partial_y)/2" /> を使うと、点 <InlineMath math="a" /> を速度 <InlineMath math="v" /> で通る曲線の像の速度は <InlineMath math="\partial f(a)\,v + \overline{\partial}f(a)\,\overline{v}" /> である。<InlineMath math="v = e^{i\theta}" /> として</p>
                <BlockMath math="\frac{Df(v)}{v} = \partial f + \overline{\partial}f\,e^{-2i\theta}" />
                <p>となる。角を保つことは、この値の偏角が <InlineMath math="\theta" /> によらないことと同値である。<InlineMath math="\theta" /> を動かすと右辺は中心 <InlineMath math="\partial f" />、半径 <InlineMath math="|\overline{\partial}f|" /> の円周を描く。円周は1本の半直線に含まれないから、半径は <InlineMath math="0" />、すなわち <InlineMath math="\overline{\partial}f = 0" /> である。これはコーシー＝リーマンの方程式で、<InlineMath math="f' = \partial f \ne 0" /> である。逆向きは、<InlineMath math="Df(v) = f'(a)v" /> が回転と定数倍であることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="f' = 0" /> の点では角は保たれません。<InlineMath math="z^m" /> は原点で角を <InlineMath math="m" /> 倍にします。</p>

            <ContentBox type="example" title="Example 4.1-1 (2次写像の直交格子)">
                <p><InlineMath math="f(z) = z^2 = (x^2 - y^2) + 2ixy" /> は、直線 <InlineMath math="x = c" />（<InlineMath math="c \ne 0" />）を放物線 <InlineMath math="u = c^2 - v^2/(4c^2)" /> に、直線 <InlineMath math="y = d" /> を放物線 <InlineMath math="u = v^2/(4d^2) - d^2" /> に写す。2つの放物線群は、原点以外の交点で直交する。</p>
            </ContentBox>

            <Figure label="Figure 4.1-1" caption={<><InlineMath math="z^2" /> による直交格子の像。</>}>
                <Fig4_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">角度が保たれることは方向についての性質でした。次に、長さや面積がどう変わるかを調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">局所的な伸縮</h2>
            <p className="leading-relaxed">正則写像は、微小な図形を <InlineMath math="|f'(a)|" /> 倍に拡大し、<InlineMath math="\arg f'(a)" /> だけ回転します。面積は <InlineMath math="|f'|^2" /> 倍になります。</p>

            <ContentBox type="theorem" title="Theorem 4.1-2 (面積公式)">
                <p><InlineMath math="f" /> が <InlineMath math="D" /> 上の単射な正則関数ならば、像の面積は次で与えられる。</p>
                <BlockMath math="\mathrm{Area}(f(D)) = \iint_D |f'(z)|^2\,dxdy" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>単射な正則関数は <InlineMath math="f' \ne 0" /> で、<InlineMath math="f" /> は <InlineMath math="D" /> から開集合 <InlineMath math="f(D)" /> への微分同相である。ヤコビ行列式は <InlineMath math="|f'|^2" /> だから、重積分の変数変換公式より従う。面積が無限大の場合は、<InlineMath math="D" /> をコンパクト集合で近似して両辺の極限をとる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">単位円板のべき級数に適用すると、係数と面積の関係が得られます。</p>

            <ContentBox type="example" title="Example 4.1-2 (べき級数と面積)">
                <p><InlineMath math="\displaystyle f(z) = \sum a_n z^n" /> が <InlineMath math="\mathbb{D}" /> で単射ならば、極座標で積分して</p>
                <BlockMath math="\mathrm{Area}(f(\mathbb{D})) = \pi\sum_{n=1}^\infty n|a_n|^2" />
                <p>を得る。<InlineMath math="f(z) = z + z^2/2" /> では <InlineMath math="\pi(1 + 1/2) = 3\pi/2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">幾何学的な量の変化がわかりました。解析の側からも、重要な不変性があります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">調和関数の不変性</h2>
            <p className="leading-relaxed">物理への応用で重要なのは、調和関数が正則な座標変換で保たれることです。</p>

            <ContentBox type="theorem" title="Theorem 4.1-3 (ラプラス作用素の変換)">
                <p><InlineMath math="f : D \to D'" /> を正則関数、<InlineMath math="u" /> を <InlineMath math="D'" /> 上の <InlineMath math="C^2" /> 級関数とすると、次が成り立つ。</p>
                <BlockMath math="\Delta(u \circ f) = |f'|^2\,(\Delta u) \circ f" />
                <p>とくに <InlineMath math="u" /> が調和なら <InlineMath math="u \circ f" /> も調和である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Delta = 4\partial\overline{\partial}" /> である。<InlineMath math="f" /> は正則なので <InlineMath math="\overline{\partial}f = 0" />、<InlineMath math="\partial\overline{f} = 0" /> である。合成の微分則より</p>
                <BlockMath math="\overline{\partial}(u \circ f) = (\overline{\partial}u)(f)\,\overline{f'}" />
                <p>となる。さらに <InlineMath math="\partial" /> を作用させると、<InlineMath math="\overline{f'}" /> は反正則だから</p>
                <BlockMath math="\partial\overline{\partial}(u \circ f) = (\partial\overline{\partial}u)(f)\,f'\,\overline{f'}" />
                <p>を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって、複雑な領域の境界値問題は、写像で単純な領域に移して解けます。</p>

            <ContentBox type="example" title="Example 4.1-3 (扇形の調和関数)">
                <p>上半平面の <InlineMath math="v(w) = \arg w/\pi" /> は調和で、正の実軸で <InlineMath math="0" />、負の実軸で <InlineMath math="1" /> である。<InlineMath math="f(z) = z^2" /> は第1象限を上半平面に写すので、<InlineMath math="u(z) = 2\arg z/\pi" /> は第1象限で調和で、実軸で <InlineMath math="0" />、虚軸で <InlineMath math="1" /> をとる。</p>
            </ContentBox>
            <p className="leading-relaxed">局所的に等角でも、大域的に単射とは限りません。</p>

            <ContentBox type="example" title="Example 4.1-4 (局所と大域)">
                <p><InlineMath math="\exp" /> は至る所で <InlineMath math="f' \ne 0" /> だが、<InlineMath math="\exp(z + 2\pi i) = \exp z" /> なので単射でない。帯 <InlineMath math="\{0 < \mathrm{Im}\,z < 2\pi\}" /> に制限すると単射で、切れ目の入った平面に写る。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="共形写像と地図">
                <p>角度を保つ写像は、地図の作成で古くから使われてきました。メルカトル図法は球面を平面に写す等角な写像で、航路の方位が正しく表されます。ただし面積は緯度が高いほど拡大されます。角度と面積を両方保つことは、球面の曲がりのためにできません。</p>
            </ContentBox>
            <p className="leading-relaxed">正則であることと角度を保つことの対応により、解析の問題を図形の変形として扱えるようになりました。次節では、最も基本的な写像である1次分数変換を調べます。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>向き付きの角を保つ写像は、導関数が <InlineMath math="0" /> でない正則関数である（Theorem 4.1-1）。</li>
                    <li>単射な正則写像による面積は <InlineMath math="|f'|^2" /> の積分である（Theorem 4.1-2）。</li>
                    <li>調和性は正則な座標変換で保たれる（Theorem 4.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
