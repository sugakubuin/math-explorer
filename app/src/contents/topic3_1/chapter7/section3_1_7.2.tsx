import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function StokesTheoremProof() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §7.1 で述べたストークスの定理の証明を完成させます。方針は、空間の曲面上の線積分をパラメータ領域 <InlineMath math="D" /> の境界の線積分に引き戻し、<InlineMath math="uv" /> 平面でグリーンの定理を使うことです。後半では、いくつかの曲面をつないだ曲面に定理を広げます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">成分ごとの証明</h2>

            <p className="leading-relaxed">定理の両辺は、ベクトル場の成分について足し合わせた形をしています。したがって、1つの成分だけをもつ場について示せば、残りの成分も同じ計算になります。空間の曲面の上の積分はそのままでは扱いにくいので、パラメータ表示を使って平面の領域の積分に直します。</p>

            <p>
                <InlineMath math="\mathbf{F}" /> が <InlineMath math="x" /> 成分だけをもつ場合を示します。<InlineMath math="\mathbf{F} = (P, 0, 0)" /> の回転は <InlineMath math="(0, \partial P/\partial z, -\partial P/\partial y)" /> です。
            </p>

            <ContentBox type="lemma" title={<span>Lemma 7.2-1 (<InlineMath math="x" /> 成分のみの場合)</span>}>
                <p>Theorem 7.1-1 の仮定のもとで、<InlineMath math="P" /> を <InlineMath math="S" /> を含む開集合上の <InlineMath math="C^1" /> 級関数とすると</p>
                <BlockMath math="\oint_{\mathbf{r}(\partial D)} P\,dx = \iint_D \left(0, \frac{\partial P}{\partial z}, -\frac{\partial P}{\partial y}\right) \cdot (\mathbf{r}_u \times \mathbf{r}_v)\,du\,dv" />
                <p className="mt-2">が成り立つ。ここで左辺は、正の向きの <InlineMath math="\partial D" /> を <InlineMath math="\mathbf{r}" /> で写した曲線に沿った線積分である。右辺は <InlineMath math="(P, 0, 0)" /> の回転の <InlineMath math="S" /> を通る流束である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbf{r}(u, v) = (x(u, v), y(u, v), z(u, v))" /> と書き、<InlineMath math="P" /> を合成関数 <InlineMath math="P(\mathbf{r}(u, v))" /> とみる。<InlineMath math="\partial D" /> を <InlineMath math="(u(t), v(t))" /> と表すと、写された曲線上で <InlineMath math="dx/dt = x_u u'(t) + x_v v'(t)" /> なので</p>
                <BlockMath math="\oint_{\mathbf{r}(\partial D)} P\,dx = \oint_{\partial D} (P x_u)\,du + (P x_v)\,dv" />
                <p className="mt-2">である。<InlineMath math="\mathbf{r}" /> は <InlineMath math="C^2" /> 級、<InlineMath math="P" /> は <InlineMath math="C^1" /> 級なので、<InlineMath math="p = P x_u" />、<InlineMath math="q = P x_v" /> は <InlineMath math="C^1" /> 級であり、<InlineMath math="uv" /> 平面でグリーンの定理を適用できる。</p>
                <BlockMath math="\frac{\partial q}{\partial u} - \frac{\partial p}{\partial v} = P_u x_v + P x_{vu} - P_v x_u - P x_{uv} = P_u x_v - P_v x_u" />
                <p className="mt-2">である。ここで <InlineMath math="x" /> が <InlineMath math="C^2" /> 級なので <InlineMath math="x_{uv} = x_{vu}" /> を用いた。連鎖律 <InlineMath math="P_u = P_x x_u + P_y y_u + P_z z_u" />（<InlineMath math="P_v" /> も同様）を代入すると、<InlineMath math="P_x" /> の項は打ち消し合い</p>
                <BlockMath math="P_u x_v - P_v x_u = -P_y(x_u y_v - y_u x_v) + P_z(z_u x_v - x_u z_v)" />
                <p className="mt-2">となる。<InlineMath math="\mathbf{r}_u \times \mathbf{r}_v" /> の第2成分は <InlineMath math="z_u x_v - x_u z_v" />、第3成分は <InlineMath math="x_u y_v - y_u x_v" /> なので、これは <InlineMath math="(0, P_z, -P_y) \cdot (\mathbf{r}_u \times \mathbf{r}_v)" /> に等しい。Proposition 5.4-1 (1) より、その <InlineMath math="D" /> 上の積分は <InlineMath math="(P, 0, 0)" /> の回転の流束である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明の要点は2つあります。まず、境界の線積分を、合成関数の微分を使って <InlineMath math="uv" /> 平面の線積分に書き直します。次に、そこへグリーンの定理を適用して偏微分を整理すると、回転と法線ベクトルの内積が現れます。</p>

            <p>
                平らな円板で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.2-1 (円板での確認)">
                <p><InlineMath math="\mathbf{r}(u, v) = (u, v, 0)" />、<InlineMath math="D" /> を単位円板とし、<InlineMath math="P = -y" /> とする。左辺は単位円に沿った <InlineMath math="\oint -y\,dx" /> であり、Proposition 4.3-1 よりこれは単位円板の面積 <InlineMath math="\pi" /> である。右辺は、<InlineMath math="\mathrm{rot}(-y, 0, 0) = (0, 0, 1)" />、<InlineMath math="\mathbf{r}_u \times \mathbf{r}_v = \mathbf{e}_3" /> なので <InlineMath math="\displaystyle \iint_D 1\,du\,dv = \pi" /> である。両辺は一致する。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">平らな円板の場合には、定理はグリーンの定理そのものです。一般の曲面は、平面の領域をパラメータ表示によって曲げて置いたものと考えることができます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">区分的に滑らかな曲面への拡張</h2>

            <p>
                立方体の箱の表面のように、1つのパラメータ表示では表せない曲面にも定理を広げます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (つないだ曲面でのストークスの定理)">
                <p>曲面 <InlineMath math="S" /> が、Theorem 7.1-1 の仮定をみたす有限個の向きつき曲面 <InlineMath math="S_1, \ldots, S_m" /> を辺でつないだものであり、2つの曲面が共有する辺は、それぞれの正の向きの境界として互いに逆向きにたどられるとする（向きの両立条件）。共有されない辺を集めたものを <InlineMath math="\partial S" /> とすると、<InlineMath math="S" /> を含む開集合上の <InlineMath math="C^1" /> 級ベクトル場 <InlineMath math="\mathbf{F}" /> について</p>
                <BlockMath math="\oint_{\partial S} \mathbf{F} \cdot d\mathbf{r} = \iint_S \mathrm{rot}\,\mathbf{F} \cdot d\mathbf{S}" />
                <p className="mt-2">が成り立つ。右辺は各 <InlineMath math="S_k" /> を通る流束の和である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="S_k" /> に Theorem 7.1-1 を適用して加える。右辺の和は <InlineMath math="\displaystyle \iint_S \mathrm{rot}\,\mathbf{F} \cdot d\mathbf{S}" /> である。左辺の和では、共有される辺は向きの両立条件より逆向きに2回現れるので、Proposition 3.3-1 (2) より線積分が打ち消し合う。残るのは共有されない辺、すなわち <InlineMath math="\partial S" /> に沿った線積分である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                上面のない箱で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.2-2 (上面のない箱)">
                <p>単位立方体 <InlineMath math="[0, 1]^3" /> の表面から上面 <InlineMath math="z = 1" /> を除いた箱 <InlineMath math="S" /> を、外向き法線で向きづける。<InlineMath math="\mathbf{F} = (-y, x, 0)" /> とすると <InlineMath math="\mathrm{rot}\,\mathbf{F} = (0, 0, 2)" /> である。側面では法線が水平なので <InlineMath math="\mathrm{rot}\,\mathbf{F} \cdot \mathbf{n} = 0" /> であり、底面では <InlineMath math="\mathbf{n} = -\mathbf{e}_3" /> なので <InlineMath math="\mathrm{rot}\,\mathbf{F} \cdot \mathbf{n} = -2" /> である。よって右辺は <InlineMath math="-2" /> である。</p>
                <p className="mt-2">境界 <InlineMath math="\partial S" /> は上の縁の正方形 <InlineMath math="z = 1" /> である。箱に上面（外向き法線 <InlineMath math="\mathbf{e}_3" />）を加えると境界のない閉曲面になるので、上面の境界（上から見て反時計回り）と <InlineMath math="\partial S" /> は逆向きである。よって <InlineMath math="\partial S" /> は上から見て時計回りにたどられる。反時計回りの循環はグリーンの定理より <InlineMath math="2 \times 1 = 2" /> なので、時計回りの循環は <InlineMath math="-2" /> であり、右辺と一致する。</p>

            </ContentBox>

            <p className="leading-relaxed">つないだ曲面では、内部の辺は隣り合う面から逆向きに2回たどられ、打ち消し合います。上面のない箱では、残るのは上の口の縁だけです。</p>
            <p className="leading-relaxed">面の数がいくつであっても、最後の計算に必要なのは、共有されない辺だけです。</p>

            <p>
                最後に、証明で用いた仮定について補足します。
            </p>

            <ContentBox type="remark" title="証明の仮定と一般化">
                <p>Lemma 7.2-1 の証明では、2階偏導関数の順序交換 <InlineMath math="x_{uv} = x_{vu}" /> のために曲面のパラメータ表示 <InlineMath math="\mathbf{r}" /> が <InlineMath math="C^2" /> 級であることを使いました。これは証明の都合による仮定であり、近似の議論を使えば弱められます。また、本章の証明は座標成分ごとの計算に頼っていますが、微分形式を使うと引き戻しと外微分の可換性という形で見通しよく書けます。これは多様体論で扱う一般のストークスの定理の内容です。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「ストークスの定理の証明」の内容を、次にまとめます。続く §7.3 では「物理学的応用」に進みます。
            </p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="(P, 0, 0)" /> に対するストークスの定理は、線積分をパラメータ領域に引き戻して <InlineMath math="uv" /> 平面でグリーンの定理を適用し、被積分関数を <InlineMath math="\mathbf{r}_u \times \mathbf{r}_v" /> の成分で表すことで示される。</li>
                    <li>各成分の等式を加えると一般の場合が得られる。</li>
                    <li>向きが両立するようにつないだ曲面では、共有される辺上の線積分が打ち消し合うので、ストークスの定理が成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
