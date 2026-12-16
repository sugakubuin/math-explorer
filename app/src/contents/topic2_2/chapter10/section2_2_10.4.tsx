import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Section2_2_10_4() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                二重積分を「3次元上の体積の質量（すなわち積分変数3つ）」に拡張したものが<strong>三重積分</strong>（Triple integral）です。フビニの定理に基づく累次積分や、線形代数の強力なツールを取り入れた一般の変数変換公式は、次元が変わっても同様に成立します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">三重積分の一般変数変換公式</h2>

            <p>
                1変数の置換積分における倍率 <InlineMath math="dx/du" />、2変数でのヤコビ行列式を一般の <InlineMath math="n" /> 次元に拡張した定理を与えます。本節の主な応用先は三重積分（<InlineMath math="n=3" />）ですが、定理は一般の <InlineMath math="n" /> 次元で述べます。
            </p>

            <ContentBox type="theorem" title="Theorem 10.4-1 (三重積分の一般変数変換公式)">
                <p><InlineMath math="U \subset \mathbb{R}^n" /> を開集合とし、<InlineMath math="\boldsymbol{f}: U \to \mathbb{R}^n" /> を単射な <InlineMath math="C^1" /> 級写像で、<InlineMath math="U" /> 上で <InlineMath math="\det J_{\boldsymbol{f}} \neq 0" /> をみたすものとする。<InlineMath math="E \subset U" /> を、境界の体積が <InlineMath math="0" /> であるコンパクト集合とし、<InlineMath math="D = \boldsymbol{f}(E)" /> とおく。このとき、<InlineMath math="D" /> 上の連続関数 <InlineMath math="g" /> に対して</p>
                <BlockMath math="\int_D g(\boldsymbol{x})\,d\boldsymbol{x} = \int_E g(\boldsymbol{f}(\boldsymbol{u}))\,|\det J_{\boldsymbol{f}}(\boldsymbol{u})|\,d\boldsymbol{u}" />
                <p className="mt-2">が成り立つ。特に <InlineMath math="n = 3" /> では、<InlineMath math="(x,y,z) = \boldsymbol{f}(u,v,w)" /> として <InlineMath math="dx\,dy\,dz = \left|\dfrac{\partial(x,y,z)}{\partial(u,v,w)}\right|du\,dv\,dw" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="J = J_{\boldsymbol{f}}" /> とおく。<InlineMath math="K = \{\boldsymbol{x} : \mathrm{dist}(\boldsymbol{x}, E) \le \rho\} \subset U" /> となる <InlineMath math="\rho > 0" /> を取ると、<InlineMath math="K" /> はコンパクトであり、<InlineMath math="K" /> 上で <InlineMath math="\|J\| \le M" />、<InlineMath math="\|J^{-1}\| \le C" />（<InlineMath math="\det J \neq 0" /> と連続性による）であり、<InlineMath math="J" /> は一様連続である。</p>
                <p className="mt-2">立方体の像の体積。<InlineMath math="\omega(\varepsilon) = \sup\{\|J(\boldsymbol{u} + \boldsymbol{z}) - J(\boldsymbol{u})\| : \boldsymbol{u} \in K,\ \|\boldsymbol{z}\| \le \sqrt{n}\varepsilon\}" /> とおくと、<InlineMath math="J" /> の一様連続性より <InlineMath math="\omega(\varepsilon) \to 0" /> である。<InlineMath math="\gamma(\varepsilon) = \sqrt{n}\,C\,\omega(\varepsilon)" /> とおくと、Proposition 9.4-1 の証明の議論（<InlineMath math="\omega" /> と <InlineMath math="\|J^{-1}\|" /> を <InlineMath math="K" /> 全体での上限に取り替える）により、<InlineMath math="K" /> に含まれる任意の立方体 <InlineMath math="Q = \boldsymbol{u} + [0, \varepsilon]^n" /> に対して</p>
                <BlockMath math="\begin{aligned} (1 - 2\gamma)^n|\det J(\boldsymbol{u})|\,\varepsilon^n &\le \mathrm{vol}\big(\boldsymbol{f}(Q)\big) \\ &\le (1 + 2\gamma)^n|\det J(\boldsymbol{u})|\,\varepsilon^n \end{aligned} \tag{1}" />
                <p className="mt-2">が成り立つ（<InlineMath math="\varepsilon" /> は十分小さいとする）。この評価が <InlineMath math="\boldsymbol{u}" /> によらず一様であることが重要である。</p>
                <p className="mt-2">格子による近似。<InlineMath math="\mathbb{R}^n" /> を1辺 <InlineMath math="\varepsilon" /> の格子の立方体に分け、<InlineMath math="E" /> に含まれるものを <InlineMath math="Q_1, \dots, Q_N" />（頂点を <InlineMath math="\boldsymbol{u}_k" />）、<InlineMath math="E" /> と交わるが <InlineMath math="E" /> に含まれないものを <InlineMath math="Q'_1, \dots, Q'_{N'}" /> とする。<InlineMath math="\partial E" /> の体積は <InlineMath math="0" /> であるから、<InlineMath math="\varepsilon \to 0" /> のとき <InlineMath math="N'\varepsilon^n \to 0" /> である。<InlineMath math="\boldsymbol{f}" /> は単射で連続であり、<InlineMath math="C^1" /> 級写像は零集合を零集合に写すので、<InlineMath math="\boldsymbol{f}(Q_k)" /> は境界を除いて互いに交わらない。<InlineMath math="\displaystyle D_\varepsilon = \bigcup_k\boldsymbol{f}(Q_k)" /> とおく。</p>
                <p className="mt-2">積分の評価。<InlineMath math="g \circ \boldsymbol{f}" /> は <InlineMath math="E" /> 上で一様連続であるから、<InlineMath math="\mathrm{osc}(\varepsilon) = \sup\{|g(\boldsymbol{f}(\boldsymbol{u})) - g(\boldsymbol{f}(\boldsymbol{u}'))| : \boldsymbol{u}, \boldsymbol{u}' \in Q_k\} \to 0" /> である。各 <InlineMath math="k" /> について、<InlineMath math="\left|\displaystyle\int_{\boldsymbol{f}(Q_k)}g\,d\boldsymbol{x} - g(\boldsymbol{f}(\boldsymbol{u}_k))\,\mathrm{vol}(\boldsymbol{f}(Q_k))\right| \le \mathrm{osc}(\varepsilon)\,\mathrm{vol}(\boldsymbol{f}(Q_k))" /> であり、式 (1) より <InlineMath math="\eta(\varepsilon) = (1 + 2\gamma)^n - 1 \to 0" /> に対して <InlineMath math="\big|\mathrm{vol}(\boldsymbol{f}(Q_k)) - |\det J(\boldsymbol{u}_k)|\varepsilon^n\big| \le \eta(\varepsilon)\,|\det J(\boldsymbol{u}_k)|\varepsilon^n" /> である。これを <InlineMath math="k" /> について足し、<InlineMath math="\displaystyle \sum_k\mathrm{vol}(\boldsymbol{f}(Q_k)) \le \mathrm{vol}(D)" /> および <InlineMath math="\displaystyle \sum_k|\det J(\boldsymbol{u}_k)|\varepsilon^n \le M^n\mathrm{vol}(K)" /> を用いると、</p>
                <BlockMath math="\begin{aligned} &\left|\int_{D_\varepsilon}g\,d\boldsymbol{x} - \sum_kg(\boldsymbol{f}(\boldsymbol{u}_k))\,|\det J(\boldsymbol{u}_k)|\,\varepsilon^n\right| \\ &\quad \le \mathrm{osc}(\varepsilon)\,\mathrm{vol}(D) + \sup|g|\,\eta(\varepsilon)\,M^n\mathrm{vol}(K) \to 0 \end{aligned}" />
                <p className="mt-2">を得る。右辺の和は、連続関数 <InlineMath math="(g \circ \boldsymbol{f})\,|\det J|" /> の <InlineMath math="E" /> 上のリーマン和であり（境界にかかる立方体の体積の和は <InlineMath math="0" /> に収束する）、<InlineMath math="\varepsilon \to 0" /> で <InlineMath math="\displaystyle\int_E g(\boldsymbol{f}(\boldsymbol{u}))\,|\det J(\boldsymbol{u})|\,d\boldsymbol{u}" /> に収束する。</p>
                <p className="mt-2">境界付近の寄与。<InlineMath math="\displaystyle D \setminus D_\varepsilon \subset \bigcup_l\boldsymbol{f}(Q'_l)" /> であり、式 (1) から <InlineMath math="\displaystyle \mathrm{vol}(D \setminus D_\varepsilon) \le \sum_l2^nM^n\varepsilon^n = 2^nM^nN'\varepsilon^n \to 0" /> である。よって <InlineMath math="\left|\displaystyle\int_Dg - \int_{D_\varepsilon}g\right| \le \sup|g|\cdot\mathrm{vol}(D \setminus D_\varepsilon) \to 0" /> である。以上を合わせて、等式が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                一次変換による変数変換は、領域を簡単な形に直すために有効です。
            </p>

            <ContentBox type="example" title="Example 10.4-1 (一次変換による変数変換)">
                <p><InlineMath math="D = \{|x| + |y| \le 1\}" /> 上で <InlineMath math="\displaystyle\iint_D(x^2 - y^2)\,dA" /> を求める。<InlineMath math="u = x + y" />、<InlineMath math="v = x - y" /> とおくと <InlineMath math="|x| + |y| = \max(|u|, |v|)" /> であるから、<InlineMath math="D" /> は <InlineMath math="E = [-1,1]^2" /> に対応する。逆変換 <InlineMath math="x = \dfrac{u + v}{2}" />、<InlineMath math="y = \dfrac{u - v}{2}" /> のヤコビ行列式の絶対値は <InlineMath math="\dfrac{1}{2}" /> であり、<InlineMath math="x^2 - y^2 = uv" /> であるから</p>
                <BlockMath math="\begin{aligned} \iint_D(x^2 - y^2)\,dA &= \frac{1}{2}\iint_{[-1,1]^2}uv\,du\,dv \\ &= \frac{1}{2}\left(\int_{-1}^1u\,du\right)\left(\int_{-1}^1v\,dv\right) = 0 \end{aligned}" />
                <p className="mt-2">である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.4-2 (楕円領域の面積)">
                <p><InlineMath math="x = au" />、<InlineMath math="y = bv" />（<InlineMath math="a, b > 0" />）とおくと、ヤコビ行列式は <InlineMath math="ab" /> であり、楕円領域 <InlineMath math="\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} \le 1" /> は単位円板 <InlineMath math="u^2 + v^2 \le 1" /> に対応する。よって楕円の面積は <InlineMath math="\displaystyle\iint dx\,dy = ab\iint_{u^2+v^2\le1}du\,dv = \pi ab" /> である。</p>
            </ContentBox>

            <p>
                変数変換公式の証明の範囲について、最後に補足しておきます。
            </p>

            <ContentBox type="remark" title="変数変換公式の厳密性">
                <p>変数変換公式は、ルベーグ積分の枠組みでより一般に（可測関数と一般の微分同相に対して）示すことができます（測度論）。この節の証明は、連続関数と <InlineMath math="C^1" /> 級の微分同相に対するものです。極座標変換のように、境界で単射性やヤコビ行列式の非零性が失われる場合は、Theorem 10.3-1 の証明のように、内側からの近似を用いて扱います。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">円柱座標・球座標</h2>

            <p>
                空間における代表的な座標系が<strong>円柱座標</strong>（Cylindrical coordinates）と<strong>球座標</strong>（Spherical coordinates, または極座標）です。それぞれのヤコビアンを計算して公式を導出します。
            </p>

            <ContentBox type="proposition" title="Proposition 10.4-1 (円柱座標・球座標のヤコビアンと積分公式)">
                <p className="font-bold">[円柱座標]</p>
                <p>
                    底面が極座標で高さが <InlineMath math="z" />。<InlineMath math="x = r \cos \theta, \ y = r \sin \theta, \ z = z" />。ヤコビアンは <InlineMath math="r" />。
                </p>
                <BlockMath math="dx \, dy \, dz = r \, dr \, d\theta \, dz" />

                <p className="font-bold mt-4">[球座標]</p>
                <p>
                    原点からの距離 <InlineMath math="r" />、<InlineMath math="z" /> 軸の正の向きから測った天頂角 <InlineMath math="\phi" />（<InlineMath math="0 \le \phi \le \pi" />）、<InlineMath math="x" /> 軸からの偏角 <InlineMath math="\theta" />（<InlineMath math="0 \le \theta < 2\pi" />）。
                </p>
                <BlockMath math="x = r \sin \phi \cos \theta, \quad y = r \sin \phi \sin \theta, \quad z = r \cos \phi" />
                <p>
                    ヤコビアンの絶対値は <InlineMath math="r^2 \sin \phi" />。
                </p>
                <BlockMath math="dx \, dy \, dz = r^2 \sin \phi \, dr \, d\phi \, d\theta" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    Theorem 10.4-1 の公式に従い、<InlineMath math="3 \times 3" /> 行列式 <InlineMath math="J = \frac{\partial(x, y, z)}{\partial(r, \phi, \theta)}" /> を計算する。
                </p>
                <BlockMath math="\begin{aligned} J &= \det \begin{pmatrix} 
                                    \frac{\partial x}{\partial r} & \frac{\partial x}{\partial \phi} & \frac{\partial x}{\partial \theta} \\
                                    \frac{\partial y}{\partial r} & \frac{\partial y}{\partial \phi} & \frac{\partial y}{\partial \theta} \\
                                    \frac{\partial z}{\partial r} & \frac{\partial z}{\partial \phi} & \frac{\partial z}{\partial \theta}
                                \end{pmatrix} \\
                                &= \det \begin{pmatrix} 
                                    \sin \phi \cos \theta & r \cos \phi \cos \theta & -r \sin \phi \sin \theta \\
                                    \sin \phi \sin \theta & r \cos \phi \sin \theta & r \sin \phi \cos \theta \\
                                    \cos \phi & -r \sin \phi & 0
                                \end{pmatrix}
                                \end{aligned}" />
                <p className="mt-2">
                    サラスの公式（あるいは余因子展開）を用いて3行目で展開する。要素が <InlineMath math="0" /> の項が1つ消える。
                </p>
                <BlockMath math="\begin{aligned}
                                    J &= \cos \phi \cdot \det \begin{pmatrix} r \cos \phi \cos \theta & -r \sin \phi \sin \theta \\ r \cos \phi \sin \theta & r \sin \phi \cos \theta \end{pmatrix} \\
                                      &\quad - (-r \sin \phi) \cdot \det \begin{pmatrix} \sin \phi \cos \theta & -r \sin \phi \sin \theta \\ \sin \phi \sin \theta & r \sin \phi \cos \theta \end{pmatrix} + 0
                                \end{aligned}" />
                <p className="mt-2">
                    それぞれの <InlineMath math="2 \times 2" /> 行列式を計算する。
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>
                        第1項の行列式：<br />
                        <InlineMath math="(r \cos \phi \cos \theta)(r \sin \phi \cos \theta) - (-r \sin \phi \sin \theta)(r \cos \phi \sin \theta)" /><br />
                        <InlineMath math="= r^2 \cos \phi \sin \phi \cos^2 \theta + r^2 \cos \phi \sin \phi \sin^2 \theta" /><br />
                        <InlineMath math="= r^2 \cos \phi \sin \phi (\cos^2 \theta + \sin^2 \theta) = r^2 \cos \phi \sin \phi" />
                    </li>
                    <li>
                        第2項の行列式：<br />
                        <InlineMath math="(\sin \phi \cos \theta)(r \sin \phi \cos \theta) - (-r \sin \phi \sin \theta)(\sin \phi \sin \theta)" /><br />
                        <InlineMath math="= r \sin^2 \phi \cos^2 \theta + r \sin^2 \phi \sin^2 \theta" /><br />
                        <InlineMath math="= r \sin^2 \phi (\cos^2 \theta + \sin^2 \theta) = r \sin^2 \phi" />
                    </li>
                </ul>
                <p className="mt-2">
                    これらを代入して整理する：
                </p>
                <BlockMath math="\begin{aligned}
                                    J &= \cos \phi \cdot (r^2 \cos \phi \sin \phi) + r \sin \phi \cdot (r \sin^2 \phi) \\
                                    &= r^2 \cos^2 \phi \sin \phi + r^2 \sin^3 \phi \\
                                    &= r^2 \sin \phi (\cos^2 \phi + \sin^2 \phi) \\
                                    &= r^2 \sin \phi
                                \end{aligned}" />
                <p className="mt-2">
                    天頂角の範囲は <InlineMath math="0 \le \phi \le \pi" /> であるため、常に <InlineMath math="\sin \phi \ge 0" /> である。よって絶対値記号は不要であり、体積要素は <InlineMath math="dV = r^2 \sin \phi \, dr \, d\phi \, d\theta" /> となる。
                </p>
                
                <p>円柱座標 <InlineMath math="x = r\cos\theta" />、<InlineMath math="y = r\sin\theta" />、<InlineMath math="z = z" /> では、ヤコビ行列式は</p>
                <BlockMath math="\frac{\partial(x,y,z)}{\partial(r,\theta,z)} = \det\begin{pmatrix}\cos\theta & -r\sin\theta & 0 \\ \sin\theta & r\cos\theta & 0 \\ 0 & 0 & 1\end{pmatrix} = r" />
                <p className="mt-2">であり、<InlineMath math="dV = r\,dr\,d\theta\,dz" /> を得る。</p>
                
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                円柱座標・球座標の公式を、体積の計算に適用します。
            </p>



            <ContentBox type="example" title="Example 10.4-3 (球の体積)">
                <p>
                    半径 <InlineMath math="R" /> の球 <InlineMath math="D = \{(x, y, z) \mid x^2 + y^2 + z^2 \le R^2\}" /> の体積 <InlineMath math="V" /> を求めよ。
                </p>
                <p className="font-bold text-slate-700 dark:text-slate-300 mt-4">[解答]</p>
                <p className="mt-2">
                    球の体積は、領域 <InlineMath math="D" /> において定数関数 <InlineMath math="1" /> を三重積分したものである。<InlineMath math="\displaystyle V = \iiint_D 1 \, dx \, dy \, dz" />
                </p>
                <p className="mt-2">
                    直交座標では複雑だが、球座標に変換すると積分領域 <InlineMath math="E" /> は <InlineMath math="0 \le r \le R" />、<InlineMath math="0 \le \phi \le \pi" />、<InlineMath math="0 \le \theta \le 2\pi" /> という直方体と同等の極めて単純な範囲となる。
                </p>
                <BlockMath math="\begin{aligned}
                                    V &= \iiint_E 1 \cdot |J| \, dr \, d\phi \, d\theta \\
                                    &= \int_0^{2\pi} \int_0^\pi \int_0^R r^2 \sin \phi \, dr \, d\phi \, d\theta
                                \end{aligned}" />
                <p className="mt-2">
                    フビニの定理を用いて塁次積分を行う。被積分関数がそれぞれの変数の関数の積で、積分区間がすべて定数であるため、それぞれの積分の積に完全に分解できる。
                </p>
                <BlockMath math="\begin{aligned}
                                    V &= \left( \int_0^{2\pi} d\theta \right) \left( \int_0^\pi \sin \phi \, d\phi \right) \left( \int_0^R r^2 \, dr \right) \\
                                    &= [\theta]_0^{2\pi} \cdot [-\cos \phi]_0^\pi \cdot \left[ \frac{r^3}{3} \right]_0^R \\
                                    &= (2\pi) \cdot (-\cos \pi - (-\cos 0)) \cdot \left( \frac{R^3}{3} \right) \\
                                    &= 2\pi \cdot (1 + 1) \cdot \frac{R^3}{3} \\
                                    &= \frac{4\pi R^3}{3}
                                \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 10.4-4 (円柱座標を用いる積分)">
                <p>放物面 <InlineMath math="z = x^2 + y^2" /> と平面 <InlineMath math="z = 4" /> で囲まれた領域は、円柱座標で <InlineMath math="0 \le r \le 2" />、<InlineMath math="r^2 \le z \le 4" /> と表される。その体積は</p>
                <BlockMath math="\begin{aligned} &\int_0^{2\pi}\!\!\int_0^2\!\!\int_{r^2}^4r\,dz\,dr\,d\theta \\ &= \int_0^{2\pi}\!\!\int_0^2(4 - r^2)\,r\,dr\,d\theta \\ &= 2\pi\left[2r^2 - \frac{r^4}{4}\right]_0^2 = 8\pi \end{aligned}" />
                <p className="mt-2">である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.4-5 (球殻上の積分)">
                <p><InlineMath math="1 \le \sqrt{x^2 + y^2 + z^2} \le 2" /> 上で <InlineMath math="\dfrac{1}{x^2 + y^2 + z^2}" /> を積分する。球座標では被積分関数は <InlineMath math="\dfrac{1}{r^2}" /> であるから</p>
                <BlockMath math="\begin{aligned} \iiint\frac{dV}{x^2 + y^2 + z^2} &= \int_0^{2\pi}\!\!\int_0^\pi\!\!\int_1^2\frac{1}{r^2}\,r^2\sin\phi\,dr\,d\phi\,d\theta \\ &= 2\pi\cdot2\cdot1 = 4\pi \end{aligned}" />
                <p className="mt-2">である。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「三重積分と一般的な変数変換」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §10.5 では「広義重積分と収束条件」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§10.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>三重積分の変数変換では、微小体積要素はヤコビアンの絶対値 <InlineMath math="|J|" /> を掛けて変換される。</li>
                    <li>円柱座標の体積要素は <InlineMath math="r \, dr \, d\theta \, dz" />、球座標の体積要素は <InlineMath math="r^2 \sin \phi \, dr \, d\phi \, d\theta" /> である。</li>
                    <li>球座標変換は、球の体積計算など、球対称な領域や関数を扱う際に強力な威力を発揮する。</li>
                    <li>変数変換公式のヤコビアンを用いると、円柱座標・球座標・一次変換などでの三重積分が計算できる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
