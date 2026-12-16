import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Section2_2_9_4() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                逆写像定理・陰関数定理の最も直接的で実用的な応用例は、<strong>座標変換</strong>（変数変換）です。
                特に重積分（多重積分）を計算する際、直交座標から極座標や球座標へ変換することで計算が飛躍的に簡単になることがありますが、このときの「微小な面積・体積の変化率」がまさにヤコビアンとして現れます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">座標変換とヤコビアン</h2>

            <ContentBox type="proposition" title="Proposition 9.4-1 (座標変換における面積・体積素の変換則)">
                <p><InlineMath math="\boldsymbol{f}" /> を <InlineMath math="\boldsymbol{u} \in \mathbb{R}^n" /> の近傍で定義された <InlineMath math="C^1" /> 級の写像とし、<InlineMath math="\det J_{\boldsymbol{f}}(\boldsymbol{u}) \neq 0" /> とする。<InlineMath math="\boldsymbol{u}" /> を1つの頂点とする1辺 <InlineMath math="\varepsilon" /> の立方体 <InlineMath math="Q_\varepsilon = \boldsymbol{u} + [0, \varepsilon]^n" /> に対して</p>
                <BlockMath math="\lim_{\varepsilon \to 0}\frac{\mathrm{vol}\big(\boldsymbol{f}(Q_\varepsilon)\big)}{\mathrm{vol}(Q_\varepsilon)} = |\det J_{\boldsymbol{f}}(\boldsymbol{u})|" />
                <p className="mt-2">が成り立つ。すなわち、微小な体積は <InlineMath math="d\boldsymbol{x} = |\det J_{\boldsymbol{f}}(\boldsymbol{u})|\,d\boldsymbol{u}" /> のように変換される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="J = J_{\boldsymbol{f}}(\boldsymbol{u})" /> とおき、<InlineMath math="\boldsymbol{\rho}(\boldsymbol{z}) = \boldsymbol{f}(\boldsymbol{u} + \boldsymbol{z}) - \boldsymbol{f}(\boldsymbol{u}) - J\boldsymbol{z}" /> とする。<InlineMath math="\displaystyle \omega(\varepsilon) = \sup_{\|\boldsymbol{z}\| \le \sqrt{n}\varepsilon}\|J_{\boldsymbol{f}}(\boldsymbol{u} + \boldsymbol{z}) - J\|" /> とおくと、<InlineMath math="J_{\boldsymbol{f}}" /> の連続性より <InlineMath math="\omega(\varepsilon) \to 0" />（<InlineMath math="\varepsilon \to 0" />）である。<InlineMath math="Q_\varepsilon - \boldsymbol{u} = [0,\varepsilon]^n" /> は凸で、その点は <InlineMath math="\|\boldsymbol{z}\| \le \sqrt{n}\varepsilon" /> をみたすので、平均値の不等式より、<InlineMath math="\boldsymbol{z}, \boldsymbol{z}' \in [0,\varepsilon]^n" /> に対して</p>
                <BlockMath math="\begin{aligned} \|\boldsymbol{\rho}(\boldsymbol{z}) - \boldsymbol{\rho}(\boldsymbol{z}')\| &\le \omega(\varepsilon)\|\boldsymbol{z} - \boldsymbol{z}'\|, \\ \|\boldsymbol{\rho}(\boldsymbol{z})\| &\le \omega(\varepsilon)\sqrt{n}\,\varepsilon \end{aligned}" />
                <p className="mt-2">が成り立つ。<InlineMath math="\gamma = \sqrt{n}\,\|J^{-1}\|\,\omega(\varepsilon)" /> とおくと、<InlineMath math="\gamma \to 0" /> であり、<InlineMath math="\|J^{-1}\boldsymbol{\rho}(\boldsymbol{z})\| \le \gamma\varepsilon" /> である。以下 <InlineMath math="\varepsilon" /> は十分小さく、<InlineMath math="\|J^{-1}\|\omega(\varepsilon) < 1" /> かつ <InlineMath math="\gamma < \dfrac{1}{2}" /> であるとする。</p>
                <p className="mt-2"><InlineMath math="\boldsymbol{f}(\boldsymbol{u} + \boldsymbol{z}) = \boldsymbol{f}(\boldsymbol{u}) + J\big(\boldsymbol{z} + J^{-1}\boldsymbol{\rho}(\boldsymbol{z})\big)" /> であるから、<InlineMath math="\boldsymbol{g}(\boldsymbol{z}) = \boldsymbol{z} + J^{-1}\boldsymbol{\rho}(\boldsymbol{z})" /> とおくと <InlineMath math="\boldsymbol{f}(Q_\varepsilon) = \boldsymbol{f}(\boldsymbol{u}) + J\big(\boldsymbol{g}([0,\varepsilon]^n)\big)" /> と書ける。</p>
                <p className="mt-2">上からの評価。<InlineMath math="\|\boldsymbol{g}(\boldsymbol{z}) - \boldsymbol{z}\| \le \gamma\varepsilon" /> であるから、<InlineMath math="\boldsymbol{g}([0,\varepsilon]^n)" /> は1辺 <InlineMath math="(1 + 2\gamma)\varepsilon" /> の立方体に含まれる。Lemma 9.1-1 より <InlineMath math="\mathrm{vol}(\boldsymbol{f}(Q_\varepsilon)) \le |\det J|(1 + 2\gamma)^n\varepsilon^n" /> である。</p>
                <p className="mt-2">下からの評価。<InlineMath math="[0,\varepsilon]^n" /> の内側の立方体 <InlineMath math="K = [\gamma\varepsilon, (1 - \gamma)\varepsilon]^n" /> を考える。<InlineMath math="\boldsymbol{w} \in K" /> を任意に取り、<InlineMath math="\Psi(\boldsymbol{z}) = \boldsymbol{w} - J^{-1}\boldsymbol{\rho}(\boldsymbol{z})" /> とおく。<InlineMath math="\|J^{-1}\boldsymbol{\rho}(\boldsymbol{z})\| \le \gamma\varepsilon" /> であるから <InlineMath math="\Psi" /> は閉集合 <InlineMath math="[0,\varepsilon]^n" /> を自分自身に写し、縮小定数は <InlineMath math="\|J^{-1}\|\omega(\varepsilon) < 1" /> である。縮小写像の原理（Theorem 9.2-1）より、<InlineMath math="\Psi(\boldsymbol{z}) = \boldsymbol{z}" />、すなわち <InlineMath math="\boldsymbol{g}(\boldsymbol{z}) = \boldsymbol{w}" /> をみたす <InlineMath math="\boldsymbol{z} \in [0,\varepsilon]^n" /> が存在する。したがって <InlineMath math="\boldsymbol{g}([0,\varepsilon]^n) \supset K" /> であり、<InlineMath math="\mathrm{vol}(\boldsymbol{f}(Q_\varepsilon)) \ge |\det J|(1 - 2\gamma)^n\varepsilon^n" /> である。</p>
                <p className="mt-2">以上より、<InlineMath math="(1 - 2\gamma)^n|\det J| \le \mathrm{vol}(\boldsymbol{f}(Q_\varepsilon))/\varepsilon^n \le (1 + 2\gamma)^n|\det J|" /> であり、<InlineMath math="\gamma \to 0" /> から主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                座標変換が一次変換である場合は、この近似が等式になります。まずこの場合を確かめます。
            </p>

            <ContentBox type="example" title="Example 9.4-1 (一次変換の場合)">
                <p><InlineMath math="\boldsymbol{f}(\boldsymbol{u}) = A\boldsymbol{u}" /> のとき、<InlineMath math="J_{\boldsymbol{f}} = A" /> は定数行列である。Lemma 9.1-1 より、任意の立方体 <InlineMath math="Q" /> について極限を取らずに <InlineMath math="\mathrm{vol}(\boldsymbol{f}(Q)) = |\det A|\,\mathrm{vol}(Q)" /> が等式として成り立つ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.4-2 (斜交座標)">
                <p><InlineMath math="u = x + y" />、<InlineMath math="v = x - y" /> とおくと、逆変換は <InlineMath math="x = \dfrac{u + v}{2}" />、<InlineMath math="y = \dfrac{u - v}{2}" /> であり、そのヤコビ行列式は</p>
                <BlockMath math="\frac{\partial(x, y)}{\partial(u, v)} = \begin{vmatrix} \frac{1}{2} & \frac{1}{2} \\ \frac{1}{2} & -\frac{1}{2} \end{vmatrix} = -\frac{1}{2}" />
                <p className="mt-2">である。よって <InlineMath math="dx\,dy = \dfrac{1}{2}\,du\,dv" /> となる。領域 <InlineMath math="D = \{(x,y) : |x + y| + |x - y| \le 2\}" /> は、<InlineMath math="(u,v)" /> 平面では <InlineMath math="|u| + |v| \le 2" /> に対応し、この菱形の面積は <InlineMath math="\dfrac{1}{2} \cdot 4 \cdot 4 = 8" /> である。したがって <InlineMath math="D" /> の面積は <InlineMath math="\dfrac{1}{2} \cdot 8 = 4" /> であり、実際 <InlineMath math="D" /> は正方形 <InlineMath math="[-1,1]^2" /> に一致する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.4-3 (極座標のヤコビアン)">
                <p>極座標 <InlineMath math="x = r\cos\theta" />、<InlineMath math="y = r\sin\theta" /> のヤコビ行列式は</p>
                <BlockMath math="\frac{\partial(x, y)}{\partial(r, \theta)} = \begin{vmatrix} \cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta \end{vmatrix} = r(\cos^2\theta + \sin^2\theta) = r" />
                <p className="mt-2">であるから、<InlineMath math="dx\,dy = r\,dr\,d\theta" /> である。これは、<InlineMath math="(r, \theta)" /> 平面の微小な長方形 <InlineMath math="[r, r + \Delta r] \times [\theta, \theta + \Delta\theta]" /> の像（扇形の一部）の面積が <InlineMath math="\dfrac{1}{2}\big((r + \Delta r)^2 - r^2\big)\Delta\theta = r\,\Delta r\,\Delta\theta + \dfrac{1}{2}(\Delta r)^2\Delta\theta \approx r\,\Delta r\,\Delta\theta" /> であることと一致する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.4-4 (球座標のヤコビアン)">
                <p>球座標 <InlineMath math="x = r\sin\varphi\cos\theta" />、<InlineMath math="y = r\sin\varphi\sin\theta" />、<InlineMath math="z = r\cos\varphi" /> のヤコビ行列は、<InlineMath math="(r, \varphi, \theta)" /> の順に</p>
                <BlockMath math="J = \begin{pmatrix} \sin\varphi\cos\theta & r\cos\varphi\cos\theta & -r\sin\varphi\sin\theta \\ \sin\varphi\sin\theta & r\cos\varphi\sin\theta & r\sin\varphi\cos\theta \\ \cos\varphi & -r\sin\varphi & 0 \end{pmatrix}" />
                <p className="mt-2">である。第3行で展開すると</p>
                <BlockMath math="\begin{aligned} \det J &= \cos\varphi\cdot r^2\sin\varphi\cos\varphi + r\sin\varphi\cdot r\sin^2\varphi \\ &= r^2\sin\varphi(\cos^2\varphi + \sin^2\varphi) = r^2\sin\varphi \end{aligned}" />
                <p className="mt-2">となる。ここで、<InlineMath math="\cos\varphi" /> の余因子は <InlineMath math="\begin{vmatrix} r\cos\varphi\cos\theta & -r\sin\varphi\sin\theta \\ r\cos\varphi\sin\theta & r\sin\varphi\cos\theta \end{vmatrix} = r^2\sin\varphi\cos\varphi" />、<InlineMath math="-r\sin\varphi" /> の余因子は <InlineMath math="-\begin{vmatrix} \sin\varphi\cos\theta & -r\sin\varphi\sin\theta \\ \sin\varphi\sin\theta & r\sin\varphi\cos\theta \end{vmatrix} = -r\sin^2\varphi" /> である。よって <InlineMath math="dV = r^2\sin\varphi\,dr\,d\varphi\,d\theta" /> を得る。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代表的な座標系のヤコビアン</h2>

            <p>
                重積分で頻繁に用いられる極座標と球座標のヤコビアンを計算し、幾何学的な意味を確認しておきましょう。
            </p>

            <ContentBox type="example" title="Example 9.4-5 (極座標と球座標のヤコビアン)">
                <p className="font-bold text-slate-700 dark:text-slate-300">1. 2次元：極座標変換</p>
                <p className="mt-2">
                    変換式 <InlineMath math="x = r \cos \theta, \; y = r \sin \theta" /> を考える。ヤコビ行列は
                </p>
                <BlockMath math="J(r, \theta) = \begin{pmatrix} \frac{\partial x}{\partial r} & \frac{\partial x}{\partial \theta} \\ \frac{\partial y}{\partial r} & \frac{\partial y}{\partial \theta} \end{pmatrix} = \begin{pmatrix} \cos \theta & -r \sin \theta \\ \sin \theta & r \cos \theta \end{pmatrix}" />
                <p>ヤコビアンは</p>
                <BlockMath math="\begin{aligned} \det J(r, \theta) &= (\cos \theta)(r \cos \theta) - (-r \sin \theta)(\sin \theta) \\ &= r(\cos^2 \theta + \sin^2 \theta) = r \end{aligned}" />
                <p className="mt-2">
                    したがって、微小面積要素は <InlineMath math="dx dy = r \, dr d\theta" /> となる。これは、「扇形」を近似する長方形の辺の長さが <InlineMath math="dr" /> と <InlineMath math="r d\theta" />（円弧の長さ）であるという図形的な直感と完全に一致する。
                </p>

                <p className="mt-6 font-bold text-slate-700 dark:text-slate-300">2. 3次元：球座標変換</p>
                <p className="mt-2">
                    変換式 <InlineMath math="x = r \sin \theta \cos \phi, \; y = r \sin \theta \sin \phi, \; z = r \cos \theta" /> を考える（<InlineMath math="\theta" /> は極角、<InlineMath math="\phi" /> は方位角）。ヤコビ行列は
                </p>
                <BlockMath math="J(r, \theta, \phi) = \begin{pmatrix} 
                                    \sin \theta \cos \phi & r \cos \theta \cos \phi & -r \sin \theta \sin \phi \\ 
                                    \sin \theta \sin \phi & r \cos \theta \sin \phi & r \sin \theta \cos \phi \\ 
                                    \cos \theta & -r \sin \theta & 0 
                                \end{pmatrix}" />
                <p>3行目でサラスの公式または余因子展開を用いてヤコビアンを計算すると、</p>
                <BlockMath math="\begin{aligned} \det J &= \cos \theta \begin{vmatrix} r \cos \theta \cos \phi & -r \sin \theta \sin \phi \\ r \cos \theta \sin \phi & r \sin \theta \cos \phi \end{vmatrix} \\ &\quad - (-r \sin \theta) \begin{vmatrix} \sin \theta \cos \phi & -r \sin \theta \sin \phi \\ \sin \theta \sin \phi & r \sin \theta \cos \phi \end{vmatrix} \end{aligned}" />
                <BlockMath math="\begin{aligned} \det J &= \cos \theta (r^2 \cos \theta \sin \theta) + r \sin \theta (r \sin^2 \theta) \\ &= r^2 \sin \theta (\cos^2 \theta + \sin^2 \theta) = r^2 \sin \theta \end{aligned}" />
                <p className="mt-2">
                    したがって、微小体積要素は <InlineMath math="dx dy dz = r^2 \sin \theta \, dr d\theta d\phi" /> となる。原点からの距離 <InlineMath math="r" /> が大きいほど、また赤道（<InlineMath math="\theta = \pi/2" />）に近いほど、セル1つあたりの体積が大きくなることを示している。
                </p>
            </ContentBox>


            <p>
                最後に、この変換則が積分の理論の中でどのような位置を占めるかを述べておきます。
            </p>

            <ContentBox type="remark" title="変数変換公式との関係">
                <p>面積素・体積素の変換則は、重積分の変数変換公式（Theorem 10.4-1）の核心です。変数変換公式では、この局所的な拡大率 <InlineMath math="|\det J_{\boldsymbol{f}}|" /> を小さな立方体にわたって足し合わせることで、積分 <InlineMath math="\displaystyle \int_{\boldsymbol{f}(U)} g\,d\boldsymbol{x} = \int_U g(\boldsymbol{f}(\boldsymbol{u}))\,|\det J_{\boldsymbol{f}}(\boldsymbol{u})|\,d\boldsymbol{u}" /> が得られます。微分形式の言葉（微分幾何）では、<InlineMath math="dx^1 \wedge \cdots \wedge dx^n" /> の変換則として定式化されます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節で扱った「座標変換への応用」の内容を、次にまとめます。次の第10章では「重積分」を学びます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§9.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>座標変換における面積・体積要素は、ヤコビアンの絶対値を掛けることによってスケール変換される（<InlineMath math="d\mathbf{x} = |\det J| \, d\mathbf{u}" />）。</li>
                    <li>ヤコビ行列式の各列ベクトルは、変換後の空間での「微小な平行六面体を張るベクトル」を意味するため、その行列式が体積になるのは線形代数の自然な結果である。</li>
                    <li>逆写像定理が（<InlineMath math="\det J \neq 0" /> の条件下で）局所的な全単射性を保証するため、この変数変換を用いた重積分の計算が正当化される。</li>
                    <li>座標変換による微小体積の拡大率はヤコビ行列式の絶対値であり、極座標では <InlineMath math="r" />、球座標では <InlineMath math="r^2\sin\varphi" /> となる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
