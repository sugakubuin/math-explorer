import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LefschetzFixedPointTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ブラウワーの不動点定理（Theorem 4.3-2）は、球体の自己写像が、不動点をもつことを述べていました。球面やトーラスの自己写像は、不動点をもつとは限りません。どのような空間の、どのような写像が不動点をもつかを、ホモロジー群への作用から判定するのが、レフシェッツの不動点定理です。本節では、写像がホモロジー群に与える作用のトレースの交代和として、レフシェッツ数を定義し、単体近似を用いて、レフシェッツ数が0でなければ、不動点が存在することを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">レフシェッツ数</h2>

            <p className="leading-relaxed">ホモロジー群が、捩れをもつことがあるので、捩れ部分群で割った自由部分に、写像を作用させます。</p>

            <ContentBox type="definition" title="Definition 5.6-1 (レフシェッツ数)">
                <p>すべての <InlineMath math="H_n(X)" /> が有限生成で、有限個を除いて0であるような空間 <InlineMath math="X" /> と、連続写像 <InlineMath math="f : X \to X" /> に対し、<InlineMath math="f_*" /> が、自由部分 <InlineMath math="H_n(X)/\mathrm{Tor}" /> に導く、自己準同型の行列のトレースを <InlineMath math="\mathrm{tr}(f_*|H_n)" /> と書く。次の整数を、<b>レフシェッツ数（Lefschetz number）</b>といい、<InlineMath math="L(f)" /> と書く。</p>
                <BlockMath math="L(f) = \sum_{n \ge 0} (-1)^n\, \mathrm{tr}(f_* | H_n(X))" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.6-1 (レフシェッツ数の例)">
                <p>(1) 恒等写像では、<InlineMath math="\mathrm{tr}(\mathrm{id}|H_n) = b_n" /> なので、<InlineMath math="L(\mathrm{id}) = \chi_H(X)" /> である。</p>
                <p>(2) 弧状連結な <InlineMath math="X" /> の定値写像では、<InlineMath math="f_*" /> は <InlineMath math="H_0 = \mathbb{Z}" /> 上で恒等写像、他の <InlineMath math="H_n" /> では0なので、<InlineMath math="L(f) = 1" /> である。</p>
                <p>(3) 球面 <InlineMath math="S^n" />（<InlineMath math="n \ge 1" />）の写像 <InlineMath math="f" /> では、<InlineMath math="L(f) = 1 + (-1)^n \deg f" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">レフシェッツ数は、ホモトピー不変です。また、チェイン複体のレベルでも計算できます。後者を示すために、まず、代数的な補題を示します。</p>

            <ContentBox type="lemma" title="Lemma 5.6-1 (ホップのトレース公式)">
                <p><InlineMath math="C_*" /> が、有限生成自由アーベル群からなる有限なチェイン複体で、<InlineMath math="\varphi : C_* \to C_*" /> が鎖写像ならば、次が成り立つ。</p>
                <BlockMath math="\sum_n (-1)^n\, \mathrm{tr}(\varphi | C_n) = \sum_n (-1)^n\, \mathrm{tr}(\varphi_* | H_n(C_*))" />
                <p>ただし、右辺のトレースは、<InlineMath math="H_n/\mathrm{Tor}" /> 上のものとする。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>有理数係数に拡大し、ベクトル空間 <InlineMath math="C_n \otimes \mathbb{Q} \supset Z_n \supset B_n" /> を考える。<InlineMath math="\varphi" /> は、これらを保つ。<InlineMath math="C_n / Z_n \cong B_{n-1}" /> と、<InlineMath math="Z_n / B_n \cong H_n \otimes \mathbb{Q}" /> は、<InlineMath math="\varphi" /> と整合する同型で、トレースは、部分空間と商空間の和になるので、次を得る。</p>
                <BlockMath math="\begin{aligned} \mathrm{tr}(\varphi | C_n) &= \mathrm{tr}(\varphi | Z_n) + \mathrm{tr}(\varphi | B_{n-1}) \\ \mathrm{tr}(\varphi | Z_n) &= \mathrm{tr}(\varphi | B_n) + \mathrm{tr}(\varphi_* | H_n) \end{aligned}" />
                <p>交代和をとると、<InlineMath math="B_n" /> の項が打ち消し合って、結論を得る。整数行列のトレースは、有理数に拡大しても変わらない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">レフシェッツ数の基本的な性質を調べます。</p>

            <ContentBox type="proposition" title="Proposition 5.6-1 (レフシェッツ数の基本性質)">
                <p>(1) <InlineMath math="f \simeq g : X \to X" /> ならば、<InlineMath math="L(f) = L(g)" /> である。</p>
                <p>(2) 球面 <InlineMath math="S^n" />（<InlineMath math="n \ge 1" />）の写像 <InlineMath math="f" /> では、<InlineMath math="L(f) = 1 + (-1)^n \deg f" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f_* = g_*" /> による（Theorem 3.2-1）。(2) <InlineMath math="H_0(S^n) = \mathbb{Z}" /> 上のトレースは1、<InlineMath math="H_n(S^n) = \mathbb{Z}" /> 上では <InlineMath math="\deg f" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単体近似とレフシェッツの不動点定理</h2>

            <p className="leading-relaxed">連続写像を、単体写像で近似するために、次の2つの準備をします。1つ目は、チェイン写像が、ホモトピーを除いて一意に決まることを保証する補題です。</p>

            <ContentBox type="lemma" title="Lemma 5.6-2 (無環担体の補題)">
                <p><InlineMath math="C_*" /> を、基底 <InlineMath math="\{\sigma\}" /> をもつ自由アーベル群のチェイン複体、<InlineMath math="D_*" /> をチェイン複体とする。各基底 <InlineMath math="\sigma" /> に、部分複体 <InlineMath math="D(\sigma) \subset D_*" /> が対応し、次を満たすとする。</p>
                <p>(i) <InlineMath math="D(\sigma)" /> は無環である。すなわち、<InlineMath math="H_k(D(\sigma)) = 0" />（<InlineMath math="k \ge 1" />）で、<InlineMath math="H_0(D(\sigma)) \to \mathbb{Z}" />（拡大準同型 <InlineMath math="\varepsilon" />）が同型である。</p>
                <p>(ii) <InlineMath math="\tau" /> が <InlineMath math="\partial \sigma" /> に現れる基底ならば、<InlineMath math="D(\tau) \subset D(\sigma)" /> である。</p>
                <p>このとき、<InlineMath math="\varphi(\sigma) \in D(\sigma)" /> を満たし、拡大準同型を保つ鎖写像 <InlineMath math="\varphi : C_* \to D_*" /> が存在し、そのような2つの鎖写像は、鎖ホモトピックである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>存在：0次元の基底 <InlineMath math="v" /> に対し、<InlineMath math="\varepsilon = 1" /> の元を <InlineMath math="D(v)_0" /> からとる。<InlineMath math="n \ge 1" /> で、<InlineMath math="\varphi" /> が <InlineMath math="n-1" /> 次まで定まったとする。<InlineMath math="\varphi(\partial \sigma) \in D(\sigma)_{n-1}" /> は、<InlineMath math="n = 1" /> のとき拡大準同型が0、<InlineMath math="n \ge 2" /> のときサイクルなので、(i) により、<InlineMath math="D(\sigma)" /> のチェインの境界である。それを <InlineMath math="\varphi(\sigma)" /> とする。</p>
                <p>一意性：2つの鎖写像 <InlineMath math="\varphi, \varphi'" /> に対し、同様に、<InlineMath math="P(\sigma) \in D(\sigma)_{n+1}" /> を、帰納的に、<InlineMath math="\partial P(\sigma) = \varphi(\sigma) - \varphi'(\sigma) - P(\partial \sigma)" /> となるようにとる。右辺は、<InlineMath math="D(\sigma)" /> のサイクル（<InlineMath math="n = 0" /> では拡大準同型が0）なので、(i) により、境界である。これは、鎖ホモトピーを与える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2つ目は、連続写像を、細分した複体からの単体写像で近似する、単体近似定理です。単体 <InlineMath math="v" /> の頂点の開星状体を <InlineMath math="\mathrm{st}(v)" />（<InlineMath math="v" /> を頂点にもつ単体の内部の和集合）と書きます。</p>

            <ContentBox type="theorem" title="Theorem 5.6-1 (単体近似定理)">
                <p><InlineMath math="K, L" /> が有限な単体的複体で、<InlineMath math="f : |K| \to |L|" /> が連続ならば、<InlineMath math="K" /> の重心細分を十分に繰り返した <InlineMath math="K'" /> と、単体写像 <InlineMath math="s : K' \to L" /> で、<InlineMath math="K'" /> の各頂点 <InlineMath math="v" /> について <InlineMath math="f(\mathrm{st}(v)) \subset \mathrm{st}(s(v))" /> を満たすものが存在する。このとき、各 <InlineMath math="x \in |K|" /> について、<InlineMath math="f(x)" /> と <InlineMath math="|s|(x)" /> は、<InlineMath math="L" /> の共通の閉単体に含まれ、<InlineMath math="|s| \simeq f" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\{f^{-1}(\mathrm{st}(w))\}_w" /> は、コンパクト距離空間 <InlineMath math="|K|" /> の開被覆なので、ルベーグ数をもつ。重心細分を繰り返すと、単体の直径は0に収束する（Proposition 3.5-1 の証明と同様）。十分細かい <InlineMath math="K'" /> では、各頂点 <InlineMath math="v" /> の開星状体 <InlineMath math="\mathrm{st}(v)" /> は、ある <InlineMath math="f^{-1}(\mathrm{st}(w))" /> に含まれる。この <InlineMath math="w" /> を <InlineMath math="s(v)" /> とする。</p>
                <p><InlineMath math="v_0, \ldots, v_r" /> が <InlineMath math="K'" /> の単体を張るとき、その内部の点は、<InlineMath math="\bigcap \mathrm{st}(v_i)" /> に入るので、<InlineMath math="\bigcap \mathrm{st}(s(v_i)) \supset f(\bigcap \mathrm{st}(v_i)) \ne \emptyset" /> である。開星状体の共通部分が空でないことは、<InlineMath math="s(v_0), \ldots, s(v_r)" /> が <InlineMath math="L" /> の単体を張ることと同値なので、<InlineMath math="s" /> は単体写像である。</p>
                <p>さらに、<InlineMath math="x" /> を、<InlineMath math="v_0, \ldots, v_r" /> の張る単体の内部の点とすると、<InlineMath math="f(x) \in \bigcap \mathrm{st}(s(v_i))" /> は、各 <InlineMath math="s(v_i)" /> を頂点にもつ単体の内部の点なので、ある単体 <InlineMath math="\rho" /> の内部にあり、<InlineMath math="\rho" /> は、すべての <InlineMath math="s(v_i)" /> を頂点にもつ。一方、<InlineMath math="|s|(x)" /> は、<InlineMath math="s(v_i)" /> の張る単体 <InlineMath math="\subset \rho" /> の点である。したがって、<InlineMath math="f(x)" /> と <InlineMath math="|s|(x)" /> を結ぶ線分は <InlineMath math="\rho" /> に含まれ、直線ホモトピーが、<InlineMath math="f" /> と <InlineMath math="|s|" /> を結ぶ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">以上の準備のもとで、レフシェッツの不動点定理を示します。</p>

            <ContentBox type="theorem" title="Theorem 5.6-2 (レフシェッツの不動点定理)">
                <p><InlineMath math="K" /> が有限な単体的複体で、<InlineMath math="f : |K| \to |K|" /> が連続写像のとき、<InlineMath math="L(f) \ne 0" /> ならば、<InlineMath math="f" /> は不動点をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>不動点がないと仮定する。<InlineMath math="|K| \subset \mathbb{R}^N" /> として、コンパクト性から、<InlineMath math="\displaystyle \varepsilon = \min_x |f(x) - x| > 0" /> である。<InlineMath math="K" /> の重心細分を繰り返して、単体の直径が <InlineMath math="\varepsilon" /> 未満の <InlineMath math="K_1" /> をとる。Theorem 5.6-1 を、<InlineMath math="f : |K_1| \to |K_1|" /> に適用して、<InlineMath math="K_1" /> の細分 <InlineMath math="K_2" /> と、単体写像 <InlineMath math="s : K_2 \to K_1" /> を得る。</p>
                <p>細分の鎖写像 <InlineMath math="\theta : C_*(K_1) \to C_*(K_2)" /> を、Lemma 5.6-2 により、担体 <InlineMath math="\sigma \mapsto" />（<InlineMath math="\sigma" /> を細分した部分複体、Theorem 4.2-1 より、無環）で定める。<InlineMath math="\Phi = s_\# \circ \theta : C_*(K_1) \to C_*(K_1)" /> は、鎖写像である。Proposition 3.1-5 の鎖写像を <InlineMath math="\varphi_1, \varphi_2" /> と書くと、Lemma 5.6-2（担体は、各単体の特異チェイン群）から、<InlineMath math="\varphi_2 \theta \simeq \varphi_1" />、<InlineMath math="\varphi_1 s_\# \simeq |s|_\# \varphi_2" /> がわかる。これと、<InlineMath math="|s| \simeq f" /> から、Theorem 4.2-1 の同型を通して、<InlineMath math="\Phi_*" /> は <InlineMath math="f_*" /> に対応する。Lemma 5.6-1 より、<InlineMath math="L(f) = \sum (-1)^n \mathrm{tr}(\Phi | C_n(K_1))" /> である。</p>
                <p><InlineMath math="C_n(K_1)" /> の基底 <InlineMath math="\sigma" /> に対し、<InlineMath math="\Phi(\sigma)" /> の <InlineMath math="\sigma" /> の係数が 0 であることを示す。0でないとすると、<InlineMath math="\theta(\sigma)" /> に現れる <InlineMath math="\sigma" /> の細分の単体 <InlineMath math="\tau" /> で、<InlineMath math="s(\tau) = \sigma" /> となるものがある。<InlineMath math="x" /> を <InlineMath math="\tau" /> の内部の点とすると、Theorem 5.6-1 の証明から、<InlineMath math="f(x)" /> は、<InlineMath math="\sigma" /> のすべての頂点を頂点にもつ単体 <InlineMath math="\rho" /> の内部の点で、<InlineMath math="x \in \tau \subset \sigma \subset \rho" /> である。したがって、<InlineMath math="|f(x) - x| \le \mathrm{diam}\, \rho < \varepsilon" /> となり、<InlineMath math="\varepsilon" /> の定義に矛盾する。よって、すべての対角成分が0で、トレースは0、<InlineMath math="L(f) = 0" /> である。これは、仮定 <InlineMath math="L(f) \ne 0" /> に矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理から、さまざまな不動点定理が従います。</p>

            <ContentBox type="corollary" title="Corollary 5.6-1 (不動点の存在)">
                <p><InlineMath math="X = |K|" /> を、有限な単体的複体の多面体とする。</p>
                <p>(1) <InlineMath math="X" /> が弧状連結で、<InlineMath math="n \ge 1" /> のとき <InlineMath math="H_n(X)" /> の自由部分が0ならば（例えば、可縮、または各 <InlineMath math="H_n" /> が有限群）、すべての連続な自己写像は、不動点をもつ。</p>
                <p>(2) <InlineMath math="\chi_H(X) \ne 0" /> ならば、恒等写像にホモトピックな自己写像は、不動点をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="L(f) = \mathrm{tr}(f_*|H_0) = 1 \ne 0" /> である。(2) <InlineMath math="L(f) = L(\mathrm{id}) = \chi_H(X) \ne 0" /> による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理を、具体的な空間に適用します。</p>

            <ContentBox type="example" title="Example 5.6-2 (不動点定理の応用)">
                <p>(1) 球体 <InlineMath math="D^n" /> は単体と同相で、可縮なので、すべての連続写像は不動点をもつ（Theorem 4.3-2 の別証明）。</p>
                <p>(2) 実射影平面 <InlineMath math="\mathbb{R}P^2 = |K_P|" /> では、<InlineMath math="H_1 = \mathbb{Z}/2" />、<InlineMath math="H_2 = 0" /> で、自由部分は <InlineMath math="H_0" /> だけなので、すべての連続な自己写像が、不動点をもつ。</p>
                <p>(3) 球面 <InlineMath math="S^n" /> の写像 <InlineMath math="f" /> は、<InlineMath math="L(f) = 1 + (-1)^n \deg f \ne 0" />、すなわち <InlineMath math="\deg f \ne (-1)^{n+1}" /> ならば、不動点をもつ（Proposition 4.3-5 (1) の別証明）。</p>
                <p>(4) トーラス <InlineMath math="T^2" /> は <InlineMath math="\chi = 0" /> で、不動点のない平行移動がある。<InlineMath math="L = 0" /> の写像が、不動点をもたないこともある、という例になっている。</p>
            </ContentBox>

            <p className="leading-relaxed">定理の適用範囲について、補足します。</p>

            <ContentBox type="remark" title="定理の適用範囲と逆">
                <p>レフシェッツの不動点定理は、有限単体的複体の多面体について示しましたが、有限 CW 複体や、コンパクトな多様体など、より広い空間（コンパクトな ENR）で成り立ちます。逆は成り立ちません。<InlineMath math="L(f) = 0" /> でも、不動点をもつ写像があり、例えば、<InlineMath math="T^2" /> の恒等写像は、<InlineMath math="L = 0" /> ですが、すべての点が不動点です。<InlineMath math="L(f) = 0" /> のとき、不動点をもたない写像にホモトピックかどうかは、ニールセンの不動点理論が扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>レフシェッツ数 <InlineMath math="L(f)" /> は、ホモロジー群の自由部分への作用のトレースの交代和で、ホモトピー不変で、<InlineMath math="L(\mathrm{id}) = \chi_H" /> である（Definition 5.6-1、Proposition 5.6-1）。</li>
                    <li>トレースの交代和は、チェイン群上でも計算できる（Lemma 5.6-1）。</li>
                    <li>連続写像は、細分した複体からの単体写像で近似できる（Theorem 5.6-1）。</li>
                    <li><InlineMath math="L(f) \ne 0" /> ならば、<InlineMath math="f" /> は不動点をもつ（Theorem 5.6-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
